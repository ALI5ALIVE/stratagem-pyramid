# Add "Signal-to-Action Lag" as a flagship thought leadership piece

## What you'll get
A new item in the Editorial Suite under the **From Signals to Action (Q2)** pillar, titled "Signal-to-Action Lag: The Unmeasured KPI Holding Operations Back", with:
- **Brief** built from the uploaded document (objective, audience, key message, angle, outline, proof points, CTA, tone).
- **Original draft** saved as version 1 so it can be compared.
- **Rewritten draft** (version 2): authoritative, executive voice, with cited sources, ready to review, edit, comment and export as a Word "Client package".

## Brief (from the upload)
- Audience: COOs, Directors of Flight Ops, Safety and Compliance leaders at airlines and rail operators.
- Key message: Signal-to-Action Lag is the most important operations KPI nobody measures; closing it is a discipline (Detect, Trigger, Orchestrate, Prove), not another tool.
- Outline kept from the upload: the drag has a name, definition, where the lag lives (inbox, spreadsheet, device), risk multiplier, why visibility is not enough, the four stages, making the lag measurable, call to action.
- Tone: confident, evidence-led, customer-first; product mentioned only at the close.

## Making it more authoritative
- Stronger opening built on a real, cited example of a known gap between a warning and action on the line.
- Citations only from well-known public sources, for example: ICAO Annex 19 and the Safety Management Manual, FAA SMS rule (14 CFR Part 5, 2024 expansion to more operators), EASA Annual Safety Review, IATA Safety Report, NTSB recommendation follow-up data, Eurocontrol and SITA cost figures (the existing sourced $25–35B exposure figure), and the Reason "Swiss cheese" model.
- Each source is verified by web search before use; any number we cannot confirm is left out, not guessed.
- Uses our existing claims: 550+ airlines, ~90% vs ~35% domain accuracy, the "Detect → Trigger → Orchestrate → Prove" naming, and our banned-terms list (no FOQA/FDM/ASAP, no "CoAnalyst").
- Adds a short "How to start measuring it" box with three steps a leader can act on Monday.
- Numbered references list at the end.

## Technical details
- Insert rows into `content_items`, `briefs` (fields + `reference_links` with source URLs), and `assets` v1 (original) and v2 (rewrite).
- Rewrite produced through the existing `generate-asset` flow (playbook + quarter theme), then checked against the terminology rules and fact-checked against the cited sources before saving.
- No code or layout changes.
