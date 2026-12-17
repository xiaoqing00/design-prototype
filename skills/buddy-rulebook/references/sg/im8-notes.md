# IM8 notes for Design Buddy users

IM8 (Instruction Manual for ICT&SS Management) is GovTech's policy manual for how agencies adopt ICT and smart systems. It covers many domains, including the Digital Service Standards (DSS), Third Party Management and Data. Design Buddy checks designs against the **DSS** part (dss-controls.md, dss-profiles.md). The rest of IM8 is mostly security and operations, and it belongs to the development and ops teams.

## Public sources (see ../sources.md)
| Source | What it is | Use in Design Buddy |
|---|---|---|
| DSS control catalog, info.standards.tech.gov.sg/control-catalog/dss/ | Public DSS controls (92) | Main source for dss-controls.md |
| DSS SSP profiles, info.standards.tech.gov.sg/ssp/ | Control levels by service type | dss-profiles.md |
| GovTechSG/tech-standards (GitHub, MIT) | IM8 Reform security catalog in OSCAL, version 2025.05.13: 137 controls in 15 groups (e.g. Application Security, Secure Development, Access Control, Data Protection, Third Party Management) | Not design rules. In `odc-handoff`, point developers to the Application Security and Secure Development groups |
| GovTech developer portal IM8 page | Overview of IM8 and its domains | Background |
| Agency intranet | Full IM8 and DSS, plus agency-set values (e.g. downtime notice days, load-time seconds) | Ask the user for the values; never ask them to paste restricted documents |

## Using AI tools with government work
- Public officers must not enter sensitive or classified information into unapproved AI systems (MDDI parliamentary reply on AI tools, 2026).
- Officers remain responsible for work drafted with AI help.
- Design Buddy therefore: uses dummy data, reminds users to check that their agency has approved the tool for their data classification, and labels all output as an AI-assisted pre-implementation check.
