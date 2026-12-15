# Domain Name Generator

A small command-line tool that brainstorms domain names for the private-landlord
research project. It sends the naming system prompt to an OpenAI chat model through
LangChain's `ChatOpenAI`, checks the prompt's hard rules in code, and lets you refine
the names over several rounds.

Everything lives in one script: `domain_generator.py`.

## Requirements

- Python 3.10 or newer (the included `.venv` uses Python 3.14)
- An OpenAI API key, or an OpenAI-compatible endpoint

## Setup

1. Install dependencies into the virtual environment:

   ```powershell
   .venv\Scripts\python -m pip install -r requirements.txt
   ```

2. Create your `.env` file from the example and fill it in:

   ```powershell
   copy .env.example .env
   ```

   | Variable             | Required | Notes                                                        |
   | -------------------- | -------- | ------------------------------------------------------------ |
   | `OPENAI_API_KEY`     | Yes      | Your API key. Never commit `.env`.                           |
   | `OPENAI_MODEL`       | Yes      | A model your account can use, e.g. `gpt-4.1`.                |
   | `OPENAI_BASE_URL`    | No       | Only for OpenAI-compatible endpoints.                         |
   | `OPENAI_TEMPERATURE` | No       | Default `0.8`. Higher gives more varied names.               |

## Running

Start an interactive session:

```powershell
.venv\Scripts\python domain_generator.py
```

The first set of names is generated straight away. Type feedback, keywords or a slash
command (see below) at the `You>` prompt, and `/quit` to leave.

You can also steer the brainstorm with keywords or short phrases:

```powershell
# Start with seeds to brainstorm around
.venv\Scripts\python domain_generator.py --once "calm, sorted, keys, plain English"

# Or send seeds as a message during a session
You> steady, tidy, records, no jargon
```

Seeds are treated as inspiration for word roots, prefixes, suffixes and coined names,
not pasted in literally. They never override the hard constraints: a seed that is
banned wording, too long, or too close to an existing brand is replaced with a
compliant alternative, and the clash is flagged in the Risk column. Later messages can
add, replace or drop seeds; feedback such as "more like steadylet" or "shorter, calmer"
changes style rather than the seeds. With no seeds, the model draws on the project
context as before.

Other ways to run it:

```powershell
# One turn only, then exit (handy for a quick test)
.venv\Scripts\python domain_generator.py --once "Generate domain name ideas"

# Continue an earlier session
.venv\Scripts\python domain_generator.py --session data\sessions\20261214-135857.json

# Continue an earlier session with one piece of feedback
.venv\Scripts\python domain_generator.py --session data\sessions\20261214-135857.json --once "more calm names"
```

## Workflow

1. **First round.** The model returns about 20 names across four families
   (descriptive, coinage, research and listening, calm and clarity), a shortlist of
   five with scores 1 to 5 on six criteria, and a list of checks to do before buying.
   The shortlist total is added up by the script, not the model.

2. **Review the names.** Note the flags column: these are rule warnings or errors
   found by the script (see "What the script checks" below).

3. **Mark names.** Tell the script which names are out and which you like, using short
   names without the extension:

   ```
   You> /reject letready landlordnotes
   You> /like steadylet
   ```

4. **Give feedback.** Type anything else as plain English, for example:

   ```
   You> more short, calm names, and avoid anything with "let" in it
   You> give me variants of steadylet
   ```

   On every round the script adds an `[App state]` block to your message listing all
   rejected and liked names. The model is told never to propose rejected names again,
   and the script also rejects any reply that repeats one.

5. **Repeat** steps 2 to 4 until you have a shortlist you are happy with.

6. **Export.**

   ```
   You> /export
   ```

   This writes two files into `data\exports\`:

   - `<session-id>-report.md`: the latest names table, shortlist, checks, flags,
     and your rejected/liked lists.
   - `<session-id>-shortlist.csv`: the five shortlisted names with each score, the
     total and the main weakness.

7. **Quit.** The session is saved automatically after every turn in
   `data\sessions\<session-id>.json`, so you can resume it later with `--session`.
   `/new` starts a fresh session at any time.

## Commands

| Command              | What it does                                                        |
| -------------------- | ------------------------------------------------------------------- |
| `/reject <names...>` | Never propose these names again (short names are fine).            |
| `/like <names...>`   | Keep these names in mind for the next round.                        |
| `/show`              | Reprint the last result.                                            |
| `/export`            | Save the last result as Markdown and a shortlist CSV.               |
| `/new`               | Start a fresh session.                                              |
| `/help`              | Show the command list.                                              |
| `/quit`              | Save and exit.                                                      |

Anything that does not start with `/` is sent to the model as feedback.

## What the script checks

After each reply the script validates the result before showing it.

- **Rule violations (error).** The script automatically asks the model once to fix
  them, listing what was wrong. A rejected name, for example, is sent back with
  "already rejected by the user". If the second reply still breaks a rule, it is shown
  with `ERROR:` in the flags column instead of being silently dropped. Errors are:
  - domain not in lowercase letters ending in `.co.uk`, `.uk` or `.com` (catches
    hyphens, digits, spaces and wrong extensions)
  - more than 20 letters before the extension
  - banned wording implying government or a regulator (`gov`, `official`, `hmrc`,
    `council`, `ombudsman`, "register your rental property")
  - a name proposed twice, or a name the user already rejected
  - a shortlisted name that is not among the proposed names
  - more than three clarifying questions, or questions mixed with names
- **Warnings (shown as a flag, no retry).**
  - fewer than 6 or more than 15 letters before the extension (target range)
  - `.com` used instead of `.co.uk` or `.uk`
  - possible resemblance to a brand the prompt says to avoid
  - fewer than 20 names proposed, not exactly 5 shortlisted, or no checks listed
- **Scores.** Each criterion must be a whole number from 1 to 5 (enforced by the
  response schema). The total out of 30 is always calculated by the script.

If the prompt seems to need more information it may return up to three questions
instead of names. Answer them in your own words and the next round continues.

**Not checked by the script or the model:** whether a domain is available, trademarked
or accepted by Google Ads. Always check a registrar, the UK Intellectual Property
Office trademark search and Companies House before buying.

## Files

```
domain_generator.py     the whole application
requirements.txt        langchain-openai, python-dotenv, pydantic
.env.example            template for .env
.env                    your key and model (not committed)
data/sessions/          saved conversations, one JSON file per session
data/exports/           Markdown reports and shortlist CSVs
README.md
```

## Customising

- **System prompt.** It is hardcoded as `SYSTEM_PROMPT` at the top of
  `domain_generator.py`: section 9 of the research brief, a "Brainstorming seeds"
  section for user-supplied keywords and phrases, and a short note mapping the output
  onto the JSON schema. Editing the brief does not change the script; edit
  `SYSTEM_PROMPT` instead.
- **Prompt rules mirrored in code.** Banned wording is in `BANNED_TOKENS`, the brand
  avoid-list in `BANNED_BRANDS`, and the domain pattern in `NAME_RE`. Keep these in
  step if you change the constraints in the prompt.
- **Response fields.** The shape the model must return is defined by the Pydantic
  models `NamingResponse`, `Candidate`, `ShortlistItem` and `Scores`.

## Troubleshooting

- **"Set OPENAI_API_KEY and OPENAI_MODEL in .env"**: `.env` is missing or one of the
  two values is blank.
- **"Model call failed"**: check the key, model name, quota and connection. The
  failed message is not kept in the conversation; send it again after fixing the
  problem.
- **Model rejects the temperature setting**: remove the `temperature=temperature`
  line in `build_llm()`.
- **Endpoint rejects `method="json_schema"`**: some OpenAI-compatible endpoints only
  support tool calling. Change it to `method="function_calling"` in `build_llm()`.
