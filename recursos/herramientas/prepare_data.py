"""Validate the reviewed dataset without restoring removed state figures."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[2]
data=json.loads((root/'recursos/data.json').read_text())
assert all(data['years'][str(y)]['states'] is None for y in range(2015,2026))
assert sum(data['years']['2026']['states'].values()) == data['years']['2026']['total']
assert data.get('sources')
print('Reviewed data preserved. Verify original sources before adding new figures.')
