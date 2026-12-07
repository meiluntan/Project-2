# CCT360-template
CCT Github Template

# Mei Lun Tan | Personal Portfolio (Project 2)
An interactive, responsive 3-page portfolio built with Bootstrap 6 (v6.0.0-alpha.1) and JavaScript.

## Theme
Option A: Extend Project 1

## Pages
- `index.html`: hub page with a hero and 8 project cards rendered from `js/data.js`
- `detail.html`: Turtle Island Charity case study with an FAQ accordion and a project details sidebar
- `contact.html`: contact form with a live character counter

## Features
1. **Dark mode toggle:** switches `data-bs-theme` on the `<html>` element and updates the button text and `aria-pressed`.
2. **Saved items counter:** each card's Save button toggles its saved state and updates the "Saved" badge in the navbar.
3. **Cards rendered from data:** 8 projects stored in `js/data.js` and rendered with a `for...of` loop in `js/main.js`.
4. **Project details dialog:** the Details button opens a Bootstrap dialog filled with that project's information.
5. **Read more / Show less:** on the detail page, shows or hides extra results text.
6. **Live character counter:** on the contact page, counts the characters typed in the message box.

Bootstrap components used: navbar with drawer, hero, cards, dialog, accordion, form fields.
Custom layouts: CSS Grid "At a Glance" block (detail page), Flexbox footer and card meta row.

## Image credits
- Project cover images (`images/*.png` except the two below): created for this project.
- `images/timeline.png` and `images/statistics.png`: screenshots of my own redesign work for Turtle Island Charity.