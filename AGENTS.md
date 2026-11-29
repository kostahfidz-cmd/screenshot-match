<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep the TanStack Start file router; the learning parent renders Outlet and content lives in leaf routes so lesson navigation remains typed and nested correctly.
- Keep the shared shell and the single auth listener at the root; invalidate user queries only on identity changes to avoid stale private data or token-refresh storms.
- Keep curriculum, progress calculations, and metadata in separate browser-safe modules; no Quran verse content belongs in static lesson fixtures.
- Persist per-user practice completion in Cloud under owner-scoped RLS; compute visible statistics from those rows instead of demo data or local storage.
- Installability is manifest-only until offline use is explicitly requested; no service worker should cache the learning app in previews.
- Assess recitation audio directly through an authenticated AI Gateway server function; never infer phonetic correctness from transcription or change self-rated completion based on AI output.
- Normalize browser-recorded and uploaded audio to validated mono PCM WAV before inference; keep recordings and feedback session-only to avoid retaining sensitive voice data.
- Map original PDF anatomy crops to letter IDs in a browser-safe asset module; preserve source page attribution rather than substituting generated anatomy.
- Keep PDF lesson supplements in a separate browser-safe module with source page numbers; render word and verse crops as PNG to preserve the source's Arabic glyphs, vowel marks, and letter highlights.
