# Hosting a Second Project on an Existing Hetzner Server (Caddy)

A record of how the **simplifylet** landing page was added alongside the existing **WealthWise** app on one Hetzner server, including the problems hit along the way.

## 1. Setup at a glance

| Item | Value |
|---|---|
| Server | Hetzner CX23 (2 vCPU, 4 GB RAM, 40 GB disk), Nuremberg |
| Server name | `ubuntu-4gb-wealthwise-dev` |
| Public IP | `2.28.63.55` |
| OS | Ubuntu |
| Reverse proxy | Caddy (automatic HTTPS via Let's Encrypt) |
| Existing app | WealthWise at `wealthwise.diy` (FastAPI on port 8000, static frontend) |
| New project | simplifylet landing page (static HTML) |

### Project separation

| | WealthWise | simplifylet |
|---|---|---|
| Folder | `/app/wealthwise-v2` | `/app/simplifylet/landing` |
| Domain | `wealthwise.diy` | its own domain |
| Backend port (if added later) | 8000 | 8001 |
| Secrets | own `.env` | own `.env` |
| Git repo | own | own |

The only shared pieces are the server and the Caddyfile.

## 2. Key concept: one server, many sites

Caddy listens on ports 80 and 443 and routes each request by **domain name** to the right folder or local port. Adding a new site means adding one new block to the Caddyfile. Nothing else on the Hetzner side changes, and one CX23 has plenty of room for a static landing page.

## 3. Connecting to the server

### SSH

```bash
ssh root@2.28.63.55
```

- First connection asks to trust the host: type `yes`.
- If you added an SSH key when creating the server, it is used automatically.
- Otherwise it asks for the root password.

### Browser console (no SSH needed)

In the Hetzner Console, open the server and click the `>_` button at the top right.

### Checking what is serving the existing app

```bash
sudo ss -tlnp | grep -E ':80|:443'
```

This showed Caddy was the reverse proxy. The existing config:

```bash
sudo cat /etc/caddy/Caddyfile
```

## 4. Step-by-step: adding the new site

### Step 1: DNS

At the domain registrar, add:

| Type | Name | Value |
|---|---|---|
| A | `@` | `2.28.63.55` |
| A | `www` | `2.28.63.55` |

Check it resolves before reloading Caddy:

```bash
dig yourdomain.com +short
```

It must print `2.28.63.55`, otherwise the HTTPS certificate request fails (Caddy retries automatically once DNS is right).

### Step 2: Create the folder on the server

```bash
mkdir -p /app/simplifylet/landing
```

### Step 3: Copy the files from Windows

Run this in **PowerShell on your Windows PC**, not on the server:

```powershell
scp -r C:\KnowledgeBase\AgenticAI\simplifylet\landing\* root@2.28.63.55:/app/simplifylet/landing/
```

The `\*` copies the *contents* of `landing`, so `index.html` ends up directly in `/app/simplifylet/landing/`.

### Step 4: Check and set permissions (on the server)

```bash
ls /app/simplifylet/landing
chmod -R o+rX /app/simplifylet
```

`index.html` should be listed directly, not inside another subfolder.

### Step 5: Edit the Caddyfile

Back up first, then edit:

```bash
cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak
nano /etc/caddy/Caddyfile
```

Leave the existing block alone and add the new one below it:

```caddy
wealthwise.diy {
    # Proxy API requests to FastAPI first
    handle /api/* {
        reverse_proxy localhost:8000
    }

    # Serve frontend static files for everything else
    handle {
        root * /app/wealthwise-v2/frontend/dist
        file_server
        try_files {path} /index.html
    }
}

yourdomain.com, www.yourdomain.com {
    root * /app/simplifylet/landing
    file_server
}
```

Save in nano: `Ctrl+O`, `Enter`, then `Ctrl+X`.

### Step 6: Validate and reload

```bash
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
systemctl status caddy
```

- `validate` checks the file without changing anything. Look for "Valid configuration".
- `reload` applies the change without dropping the running WealthWise site.
- `status` should show `active (running)`.

### Step 7: Test

```bash
curl -I https://yourdomain.com
curl -I https://wealthwise.diy
```

Both should return `HTTP/2 200`.

## 5. Issues faced and fixes

| Issue | Cause | Fix |
|---|---|---|
| Not sure how to SSH in | Unknown username and login method | `ssh root@2.28.63.55`. Use `-i path/to/key` if the key is in a non-default location. |
| Forgot the SSH password | No saved password | If still logged in anywhere (including the browser console), run `passwd`. Otherwise use **Actions > Reset root password** in the Hetzner Console (may restart the server briefly). |
| `scp` asked for a password and said "Permission denied" | The `scp` command was run **on the server** (prompt showed `root@ubuntu-...`), so it tried to SSH back into itself, and `C:\...` does not exist there | Run `scp` from **PowerShell on the Windows PC**, where the folder lives. |
| Unsure where `index.html` was | File was inside a `landing` subfolder | Copy `landing\*` into `/app/simplifylet/landing/` so `index.html` sits at the top of the served folder. |
| Not sure how to save Caddyfile changes | Editing in nano | `Ctrl+O`, `Enter`, `Ctrl+X`. Then validate and reload, since saving alone does not apply changes. |
| Warning: "Caddyfile input is not formatted" | Indentation inconsistencies | Harmless. Optional fix: `caddy fmt --overwrite /etc/caddy/Caddyfile` then `systemctl reload caddy`. |

## 6. Troubleshooting checklist

| Symptom | Likely cause | What to do |
|---|---|---|
| Certificate or TLS error on the new domain | DNS not pointing at the server yet | `dig yourdomain.com +short`. Wait for propagation; Caddy retries automatically. |
| `403 Forbidden` | Caddy cannot read the files | `chmod -R o+rX /app/simplifylet`. If `/app` is restricted: `chmod o+x /app`. |
| `404` or blank page | `index.html` in the wrong folder | `ls /app/simplifylet/landing` and confirm `index.html` is listed directly. |
| Caddy fails to reload | Syntax error in the Caddyfile | Run `caddy validate`. Restore the backup if needed (below). |
| Can't connect over SSH | Port 22 blocked or wrong credentials | Check the Hetzner Firewalls tab; use the browser console as a fallback. |
| Need to see what went wrong | | `journalctl -u caddy --no-pager -n 50` |

### Rolling back a bad Caddy change

```bash
cp /etc/caddy/Caddyfile.bak /etc/caddy/Caddyfile
systemctl reload caddy
```

## 7. Updating the landing page later

Content changes need no Caddy reload. Just re-run the `scp` from Windows:

```powershell
scp -r C:\KnowledgeBase\AgenticAI\simplifylet\landing\* root@2.28.63.55:/app/simplifylet/landing/
```

Only changes to the Caddyfile itself need `systemctl reload caddy`.

## 8. Best practices

- **Back up before changing shared config.** The Caddyfile is the one file both projects share. Keep `Caddyfile.bak`, and consider enabling Hetzner backups (Options panel > Backups).
- **Always validate before reload.** A failed validate changes nothing, so the live site is unaffected.
- **Never copy `.env` files, API keys or databases between projects.** Give each its own secrets and its own database.
- **Firewall:** only ports 22 (SSH), 80 and 443 need to be open. Keep app ports like 8000 internal.
- **Use SSH keys instead of passwords** to avoid lockouts:

  ```powershell
  ssh-keygen -t ed25519
  type $env:USERPROFILE\.ssh\id_ed25519.pub
  ```

  Then on the server:

  ```bash
  mkdir -p ~/.ssh
  echo "PASTE_YOUR_PUBLIC_KEY_HERE" >> ~/.ssh/authorized_keys
  chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys
  ```

- **Optional cleaner layout:** add `import /etc/caddy/sites/*.caddy` once at the bottom of the main Caddyfile, then give each project its own file in `/etc/caddy/sites/`. New projects then never touch the main file.

## 9. Next steps

- **Sign-up form, quickest route:** embed a third-party form (Tally, Formspree, Buttondown) with no backend to run.
- **Sign-up form, self-hosted:** a small FastAPI service on port 8001 storing emails in SQLite, with a `handle /api/*` block in the new Caddy site:

  ```caddy
  yourdomain.com, www.yourdomain.com {
      handle /api/* {
          reverse_proxy localhost:8001
      }
      handle {
          root * /app/simplifylet/landing
          file_server
      }
  }
  ```

- Put the landing page in its own Git repo so updates become `git pull` on the server.
