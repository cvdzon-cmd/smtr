# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the **SMTR (Safety & Medical Training) BV** project — a Dutch workplace safety training organization offering BHV, VCA, and resuscitation courses. The repository contains:

- A static HTML branding presentation prototype
- Microsoft Access databases for student/course administration

## Key Files

| File | Purpose |
|------|---------|
| `smtr_branding_index_one_url_for_lies.html` | Interactive branding presentation with logo concepts, color palette, typography, audience segments, and working booking/contact pages |
| `CursistenAdministratie.accdb` | Main student/participant administration database |
| `dbSMTR - lokale tabellen.accdb` | Local lookup/reference tables database (course types, instructors, locations) |

## HTML Branding Presentation

**No build step required.** Open the HTML file directly in a browser.

Structure within the single HTML file:
- 6 navigable sections: Cover, Logo Showcase (10 concepts + preferred), Color Palette, Typography, Target Audiences, Working Pages
- Self-contained: all CSS and JS are embedded inline
- Uses CSS custom properties (`--r`, `--g`, `--d`) for brand colors
- Live course data pulls from Google Sheets; form submissions via Formspree

**Key JavaScript functions:**
- `ixScroll()` — smooth scroll navigation between sections
- `sendPrompt()` — sends prompts to Claude from within the page

## Design System

**Colors:** Red `#C8102E` (urgency), Green `#2E7D5B` (vitality), Dark `#1A2B33` (authority)

**Typography:** Inter (via Google Fonts) — all weights embedded

**Logo philosophy:** 10 modern concepts avoiding cross/medical clichés. Preferred shortlist to be selected by stakeholder (Lies).

## Target Audiences

1. MKB & kantoren — BHV basics
2. Bouw & industrie — VCA certification
3. Zorg & particulieren — Resuscitation/AED
4. Overheid & corporates — Volume/audit trails

## Language

All UI text, comments, and documentation are in **Dutch**.
