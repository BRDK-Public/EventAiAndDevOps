# Research with AS Help and B&R Community

Use whenever a platform fact is needed: a function block's inputs and status codes, a parameter
range, an error number, a configuration element, or how others solved the same problem.

## AS Help first

The AS Help MCP serves the help system of one Automation Studio generation (the server is started
with `--as-version 4` or `--as-version 6`). Query the one that matches the generation from Orient.

1. `search_help` with the function block, error number, or concept.
2. `get_page_by_id` for each promising hit. `get_breadcrumb` shows where a page sits when two hits
   look alike.
3. Read the page itself; search snippets leave out conditions and version notes.

A fact is settled when you can cite the page title and page ID. Put the citation where the fact is
used: the spec, a comment on non-obvious code, or the PR evidence.

## B&R Community second

The B&R Community MCP searches the public forum for field experience: workarounds, symptoms, and
version-specific bugs that the help does not describe.

1. `search_community`, preferring solved topics.
2. `get_topic` to read the whole thread, including the accepted answer and later corrections.

A community answer is a lead. Confirm it in AS Help or reproduce it in ARSim before relying on it,
and label it unverified wherever it is used without that.

## Keep searches clean

Community searches go to a public site. Search with generic technical terms: function block names,
error numbers, AR versions, symptoms. Customer names, plant names, IP addresses, and project code
stay out of every query.

## Record what you learned

When research settles a term, a rule, or a design choice the project had not written down, record it
with `/domain-modeling` in the glossary or an ADR (`docs/agents/domain.md` says where they live),
together with the AS Help citation. The next session starts from the record.
