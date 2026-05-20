# Scouting System Standard

For sports/talent products, scouting features must be backend-first and evidence-based.

## Required Concepts

- athlete profile/dossier;
- positions;
- archetypes;
- skills;
- metrics;
- verification level;
- media evidence;
- scout reports;
- shortlists;
- matching/search.

## UI Requirements

Scouting screens must look useful from the first run:

- athlete cards with meaningful data;
- filters for position/location/verification/archetype;
- detail pages with dossier sections;
- shortlists with saved athletes;
- report detail pages;
- verification badges.

## Rule

Matching/scoring logic belongs in backend services. Shared-core can expose the output and seeded/demo view models, but must not become the source of truth for scoring.

