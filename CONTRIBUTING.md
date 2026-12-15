# Contributing a dataset

Thank you for helping students discover ecological data that are suitable for learning regression and related modelling approaches.

## Scope

This repository stores **links and descriptive metadata**, not the datasets themselves. Please do not commit data files copied from another repository, even when they are openly licensed. Link to the canonical source instead.

A proposed dataset should be:

1. ecological in subject;
2. publicly discoverable through a stable repository or data portal;
3. accessible under stated conditions;
4. documented well enough to identify the sampling design and variables;
5. useful for teaching one or more statistical modelling approaches.

## FAIR information required

Please provide:

- dataset title and creators;
- canonical dataset URL and persistent identifier;
- year and requested citation;
- licence or terms of reuse;
- ecological context and geographic/temporal scope;
- observational unit and sampling design;
- names and formats of the principal teaching files;
- candidate response variables, predictors, grouping factors and effort variables;
- modelling approaches the design could support;
- cautions about dependence, imperfect detection, missingness, zeros, censoring, spatial structure or other limitations.

The URL should lead to the **dataset record itself** whenever possible, rather than only to a journal article. A publication link may be included in addition to the data record.

## Ways to contribute

### Propose a dataset without editing files

Open a **Dataset proposal** issue and complete the form. A maintainer can verify and add the entry.

### Submit a pull request

1. Add one row to `ecological_datasets_metadata.csv`.
2. Add or update the matching row in `docs/data/ecological_datasets_metadata.csv`.
3. Add the canonical source link to `docs/data/data_links.csv`.
4. Add a complete BibTeX entry to `ecological_datasets.bib`.
5. Do not add the dataset files.
6. Preview the landing page and detailed catalogue.

Keep descriptions factual and concise. Avoid claiming that a model is appropriate solely because the response has a particular format. Sampling design and scientific purpose matter.

## Review checklist

Maintainers will check that:

- the source link works and identifies the original dataset;
- the data are publicly accessible or the access conditions are clearly stated;
- the licence and citation are visible at the source;
- the description distinguishes data structure from modelling recommendations;
- no third-party data have been copied into this repository;
- text and identifiers use UTF-8 consistently.
