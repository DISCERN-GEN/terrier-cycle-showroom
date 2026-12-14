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

## Project rules
- Catalogue, prices, upgrade rules and WhatsApp messages live in src/lib/catalogue.ts; pages read from it so prices change in one place. Upgrade rules are tested in src/test/catalogue.test.ts.
- Forms hand off to WhatsApp (wa.me prefilled) and store nothing; no backend is enabled. Say so honestly in the UI.
- Chat assistant: src/lib/chat.functions.ts, Responses API with strict json_schema returning reply + lead fields; no persistence (owner chose fresh each visit). Custom lightweight widget instead of AI Elements to keep the bundle small.
- Upgrades are display-only: never add selection controls or totals.
- Security headers are added in src/server.ts; the public chat server fn is capped by zod limits and a best-effort per-IP limiter (src/lib/rate-limit.server.ts) because it spends AI credits.
- Use the shared site-container utility for full-width content gutters and width; consistent page alignment keeps layouts calm across screen sizes.

- Store replacement catalogue media as fresh Lovable asset pointers and retain previous pointers; existing deployments must keep their images.
- Keep share-only 1200×630 renditions in src/lib/social-images.ts, separate from displayed catalogue photos, so social sizing never changes site imagery.
- Structured data uses shared catalogue facts and visible page claims; omit model-level offers when only range-wide pricing is known to avoid misleading search results.
