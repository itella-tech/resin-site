"""Interactive setup only. Daily reports use the stored refresh token."""
import json
import os
import sys
import tempfile
from pathlib import Path
from google_auth_oauthlib.flow import InstalledAppFlow


def login():
    config = json.load(sys.stdin)
    scopes = ['https://www.googleapis.com/auth/' + name for name in
              ('analytics.readonly', 'webmasters.readonly')]
    flow = InstalledAppFlow.from_client_config(config, scopes, autogenerate_code_verifier=True)
    credentials = flow.run_local_server(
        host='127.0.0.1', port=0, prompt='consent', timeout_seconds=1200,
        authorization_prompt_message=None,
        success_message='Return to T3 Code to check the connection. You can close this tab.')
    if not credentials.refresh_token or set(credentials.granted_scopes or scopes) != set(scopes):
        raise ValueError('Both read-only permissions are required')
    directory = Path(sys.argv[1])
    with tempfile.NamedTemporaryFile(mode='w', dir=directory, delete=False) as f:
        json.dump(dict(client_id=credentials.client_id, client_secret=credentials.client_secret,
                       refresh_token=credentials.refresh_token), f)
    os.replace(f.name, directory / 'application_default_credentials.json')


try:
    login()
except Exception as exc:
    sys.exit('OAuth login failed: ' + type(exc).__name__)
