# FAIR Ecological Datasets for Regression Models

This repository is a curated **discovery catalogue** of freely available ecological datasets that students and instructors can use to practise statistical modelling.

**It is not a data archive.** Dataset files remain in their original repositories. Each catalogue entry should link to the canonical data record, where users can read the metadata, licence and citation requested by the data creators.

## Browse the collection

- **GitHub Pages:** <https://tiagoamarques.github.io/FAIREcologicalDatasetsForRegressionModels/>
- **Detailed teaching catalogue:** <https://tiagoamarques.github.io/FAIREcologicalDatasetsForRegressionModels/catalogue.html>
- **Machine-readable metadata:** [`ecological_datasets_metadata.csv`](ecological_datasets_metadata.csv)

The catalogue highlights ecological context, study design, key characteristics, potential modelling approaches and cautions that students should resolve before analysis. Suggested models are starting points, not prescriptions.

## Contribute a FAIR dataset

Contributions are welcome from data creators, instructors and students. A strong entry provides:

- a stable link to the dataset at its original public repository;
- a persistent identifier, preferably a DOI;
- a clear licence and requested citation;
- enough metadata to identify the response, observational unit, replication, grouping and sampling effort;
- a short explanation of useful modelling questions and important limitations.

Start with the [contribution guide](CONTRIBUTING.md) or use the **Propose a dataset** issue form.

## Repository structure

```text
.
├── docs/                                  # GitHub Pages site
│   ├── index.html                         # Landing page and searchable catalogue
│   ├── catalogue.html                     # Detailed Quarto teaching catalogue
│   ├── assets/                            # Site styles and JavaScript
│   └── data/                              # Catalogue metadata and source links only
├── ecological_datasets_catalogue.qmd      # Reproducible detailed catalogue source
├── ecological_datasets_metadata.csv       # Curated descriptive metadata
├── ecological_datasets.bib                # Dataset/publication citations
├── CONTRIBUTING.md
└── .github/                               # Contribution forms and Pages deployment
```

No third-party dataset files should be committed to this repository.

## Local preview

Because the landing page loads CSV metadata in the browser, preview it through a local web server rather than opening `docs/index.html` directly:

```bash
quarto preview ecological_datasets_catalogue.qmd
```

or serve the `docs` folder with any static HTTP server.

## Attribution and reuse

The catalogue does not relicense the datasets it links to. Users must follow the licence, citation and access conditions at each original repository. Contributors must not upload third-party data files here.
