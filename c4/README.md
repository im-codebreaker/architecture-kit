# C4 diagrams as code

An example of the [C4 model](https://c4model.com) written in [Structurizr DSL](https://docs.structurizr.com/dsl): a small fictional online shop.
Copy [`workspace.dsl`](workspace.dsl) into your project, then replace the shop with your own system.

## What is inside

The system is described **once**, in `model`. The diagrams in `views` are generated from it.

| View | Question it answers | arc42 section |
| --- | --- | --- |
| `SystemContext` (level 1) | Who uses the system, and which systems does it exchange data with? | 3 |
| `Containers` (level 2) | What runs separately inside the system? | 5 |

A C4 container is an application or a data store that runs separately: a website, an API, a database. It is not always a Docker container. Modules such as Orders or Pricing are *components* inside the API (level 3), so they are not shown here.

## View the diagrams

Requires Docker. From the root of the repository:

```bash
docker run -it --rm -p 127.0.0.1:8080:8080 -v "$PWD/c4:/usr/local/structurizr" structurizr/structurizr local
```

Open <http://localhost:8080>. After a change in `workspace.dsl`, refresh the page. The legend is available from the diagram toolbar.

This command replaces Structurizr Lite. It creates `workspace.json` and `.structurizr/` next to the DSL file: they are generated, so git ignores them.

## Check the file

```bash
docker run --rm -v "$PWD/c4:/usr/local/structurizr" structurizr/structurizr validate -workspace workspace.dsl
```

It prints nothing when the file is valid.

## Export to PNG or SVG

The export needs a browser, so it uses a larger image (about 6 GB):

```bash
docker run --rm -v "$PWD/c4:/usr/local/structurizr" structurizr/structurizr:2026.09.19-playwright export -workspace workspace.dsl -format png -output export
```

Use `-format svg` for SVG. Each view gives two files: the diagram and its legend (`-key`).

## Review checklist

- [ ] Every box has at least one arrow.
- [ ] Every arrow says why, and with which protocol.
- [ ] Every container runs separately.
- [ ] External systems look different from ours.
- [ ] Someone who does not know the system can understand the diagram without help.
