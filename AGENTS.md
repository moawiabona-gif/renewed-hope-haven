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

- Home-screen support uses a static JSON manifest and PNG icons linked from the root head, without an app-shell service worker; offline caching is outside this feature's scope and must not affect previews.
- Keep homepage app promotion in a dedicated presentation component using existing semantic tokens and shared buttons, so it does not change clinic workflows or the site's identity.
- Restore saved language in a mount effect and persist only after restoration, so SSR matches the initial browser render and does not overwrite a returning visitor's preference.
- Keep bilingual shop catalogue data separate from its presentation; the final homepage category card opens the /supplies route, whose subcategory lives in the `cat` search param so each product list is linkable and Back works; WhatsApp links do not write medicine-order records, so retail products do not alter clinic workflows.
- Render all homepage category tiles through the shared CategoryCard using the original card-soft and icon styles, so new categories cannot drift from the clinic categories.
- Catalogue consumers accept readonly ShopProduct arrays, and cross-category flattening specifies ShopProduct explicitly, so immutable heterogeneous category tuples remain type-safe.

- Footer destinations must exist in the file route tree; retain unfinished destinations as non-clickable labels until their real pages are added, avoiding dead links.
- Admin changes use server-verified PIN sessions and privileged server functions, while customer pages read the live Cloud catalogue and service prices; this keeps credentials off the client and makes edits visible without code changes.
- Admin RPCs also carry the server-encrypted session in a scoped header, held only in page memory, so blocked preview cookies cannot break PIN login; every operation still verifies the session server-side.
