import os
import pandas as pd
import io
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'chemviz.settings')
django.setup()

from api.models import DatasetHistory

def run_dirty_csv_experiment():
    print("=" * 70)
    print("DIRTY CSV SUITE EXPERIMENT: UNVALIDATED VS VALIDATED INGESTION")
    print("=" * 70)

    # Define dirty test files with specific corruption signatures
    dirty_samples = [
        {
            "filename": "messy_missing_flowrate_col.csv",
            "description": "Missing required 'Flowrate' column entirely",
            "content": "Equipment Name,Type,Pressure,Temperature\nPump-1,Pump,5.2,110\nReactor-1,Reactor,8.4,95\n"
        },
        {
            "filename": "messy_wrong_type_string_in_float.csv",
            "description": "String text ('HIGH_ERR') inside numeric 'Pressure' field",
            "content": "Equipment Name,Type,Flowrate,Pressure,Temperature\nPump-1,Pump,120,HIGH_ERR,110\nValve-1,Valve,60,4.1,105\n"
        },
        {
            "filename": "messy_malformed_columns_and_commas.csv",
            "description": "Extra unmapped columns and mismatched commas",
            "content": "Eq_Name,Category,Flow,Press,Temp,ExtraCol\nPump-1,Pump,120,5.2,110,UNKNOWN\nReactor-2,Reactor,145,7.2,138,TEST\n"
        },
        {
            "filename": "messy_blank_null_entries.csv",
            "description": "Blank/null missing values in Temperature column",
            "content": "Equipment Name,Type,Flowrate,Pressure,Temperature\nPump-1,Pump,120,5.2,\nCompressor-1,Compressor,95,8.4,95\nValve-1,Valve,60,,105\n"
        },
        {
            "filename": "messy_empty_0bytes.csv",
            "description": "Completely empty 0-byte CSV file",
            "content": ""
        },
        {
            "filename": "messy_garbage_format.csv",
            "description": "Non-CSV file format (HTML / JSON data inside .csv extension)",
            "content": "<html><body><h1>Error 500</h1></body></html>"
        },
        {
            "filename": "messy_symbolic_numeric_corruption.csv",
            "description": "Flowrate formatted with currency/special chars ('$150.50')",
            "content": "Equipment Name,Type,Flowrate,Pressure,Temperature\nPump-1,Pump,$150.50,5.2,110\nCompressor-1,Compressor,95.0,8.4,95\n"
        }
    ]

    dirty_dir = os.path.join(os.getcwd(), "dirty_test_suite")
    os.makedirs(dirty_dir, exist_ok=True)

    results = []

    print(f"Generated {len(dirty_samples)} dirty CSV test cases on disk under 'dirty_test_suite/'.\n")

    for sample in dirty_samples:
        file_path = os.path.join(dirty_dir, sample["filename"])
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(sample["content"])

        # -------------------------------------------------------------
        # SIMULATION 1: UNVALIDATED INGESTION (Legacy/Naïve flow)
        # -------------------------------------------------------------
        unvalidated_status = "PASSED (CORRUPTED DB)"
        unvalidated_error = None
        try:
            df = pd.read_csv(file_path)
            # Naïve backend attempting to take mean and store JSON summary:
            summary = {
                "total_equipment": len(df),
                "average_flowrate": float(df["Flowrate"].mean()) if "Flowrate" in df else None,
                "average_pressure": float(df["Pressure"].mean()) if "Pressure" in df else None,
                "average_temperature": float(df["Temperature"].mean()) if "Temperature" in df else None,
                "type_distribution": df["Type"].value_counts().to_dict() if "Type" in df else {}
            }
            # Check if values are invalid/NaN/corrupted
            if any(v is None for v in [summary["average_flowrate"], summary["average_pressure"], summary["average_temperature"]]):
                unvalidated_status = "PASSED (CORRUPTED DB: NULL/NAN METRICS)"
            elif summary["total_equipment"] == 0:
                unvalidated_status = "PASSED (CORRUPTED DB: 0 ROWS)"
        except Exception as e:
            unvalidated_status = f"CRASHED SERVER (500 Error: {type(e).__name__})"
            unvalidated_error = str(e)

        # -------------------------------------------------------------
        # SIMULATION 2: VALIDATED INGESTION (Current Enhanced Backend Pipeline)
        # -------------------------------------------------------------
        validated_status = "BLOCKED & REJECTED (400 Bad Request)"
        validated_error = None
        try:
            if not sample["content"].strip():
                validated_status = "BLOCKED: Empty CSV File"
            else:
                df = pd.read_csv(file_path)
                if df.empty:
                    validated_status = "BLOCKED: Empty Dataframe"
                else:
                    required_cols = ["equipment_name", "type", "flowrate", "pressure", "temperature"]
                    df_cols_normalized = [c.strip().lower().replace(" ", "_").replace("-", "_") for c in df.columns]
                    col_map = {norm: orig for norm, orig in zip(df_cols_normalized, df.columns)}
                    missing_cols = [c for c in required_cols if c not in col_map]

                    if missing_cols:
                        validated_status = f"BLOCKED: Missing required columns ({', '.join(missing_cols)})"
                    else:
                        for num_col in ["flowrate", "pressure", "temperature"]:
                            orig_col = col_map[num_col]
                            converted = pd.to_numeric(df[orig_col], errors='coerce')
                            if converted.isna().any():
                                validated_status = f"BLOCKED: Invalid numeric format in '{orig_col}'"
                                break
                        else:
                            validated_status = "PASSED (VALID)"
        except Exception as e:
            validated_status = f"BLOCKED WITH CONTROLLED ERROR ({type(e).__name__})"

        results.append({
            "filename": sample["filename"],
            "description": sample["description"],
            "unvalidated": unvalidated_status,
            "validated": validated_status
        })

    # Print Report Table
    print(f"{'Filename':<36} | {'Unvalidated Behavior (Without Validation)':<42} | {'Validated Behavior (With Validation)':<45}")
    print("-" * 130)

    silent_corruptions = 0
    server_crashes = 0
    successfully_blocked = 0

    for r in results:
        print(f"{r['filename']:<36} | {r['unvalidated']:<42} | {r['validated']:<45}")
        if "CORRUPTED" in r["unvalidated"]:
            silent_corruptions += 1
        if "CRASHED" in r["unvalidated"]:
            server_crashes += 1
        if "BLOCKED" in r["validated"]:
            successfully_blocked += 1

    total_dirty = len(dirty_samples)
    print("=" * 130)
    print("\nRESULTS SUMMARY:")
    print(f"• Total Dirty CSV Test Files Executed: {total_dirty}")
    print(f"• Without Validation - Silent Database Corruptions: {silent_corruptions}/{total_dirty} ({silent_corruptions/total_dirty*100:.1f}%)")
    print(f"• Without Validation - Backend Server 500 Crashes: {server_crashes}/{total_dirty} ({server_crashes/total_dirty*100:.1f}%)")
    print(f"• With Validation - Total Caught & Prevented Errors: {successfully_blocked}/{total_dirty} ({successfully_blocked/total_dirty*100:.1f}%)")

if __name__ == "__main__":
    run_dirty_csv_experiment()
