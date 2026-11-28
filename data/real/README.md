# Real Samsung Data

Raw fault-code data scraped and curated for the PROCASTO vector database.

## Files

| File | Description |
|------|-------------|
| `samsung_appliance_codes.csv` | 400+ Samsung appliance error codes across washer, dryer, AC categories |
| `samsung_fault_data.xlsx` | Source spreadsheet with raw data before cleaning |
| `samsung_washer_faults.csv` | Washer-specific subset used for initial ingest |

## Data sources

- Samsung SmartThings developer documentation
- Samsung appliance manual PDFs (see `backend/data/manuals/` for converted Markdown)
- Community reports from Samsung support forums

## Usage

The data is ingested into the ChromaDB vector database by:

```bash
cd backend
uv run python scripts/ingest_samsung_faults.py
```

This creates or updates the vector store in `backend/data/vector_db/`.

## License

The raw manufacturer data remains the property of Samsung Electronics. See
`backend/data/licenses/` for applicable open-source licence notices.
