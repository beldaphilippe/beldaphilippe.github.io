---
title: "Finance Manager"
summary: "Household expense tracking on Linux and Android, with local data and encrypted files."
tags: ["Python", "Flask", "Android", "Java", "Encryption"]
year: "2025"

repo: "https://github.com/beldaphilippe/finance-manager-linux"
#featured: false
---

A personal expense management project in two parts: a local web application for Linux and a modified Android app.

## Linux application

A tool for tracking household expenses. A shell script starts a local HTTP server and opens the interface in Firefox, where you can view, add, edit and delete entries.

- Local data storage, encrypted at rest and decrypted at runtime
- Support for CSV and encrypted CSV (`.csv.enc`) files
- Built with Python and Flask

Run it with:

    ./fmanager.sh
    ./fmanager.sh <filepath>

[View the Linux repository](https://github.com/beldaphilippe/finance-manager-linux)

## Android application

A fork of [Privacy Friendly Finance Manager](https://github.com/SecUSo/privacy-friendly-finance-manager) by SecUSo. The original app provides the base for managing personal finances.

My modifications:

- CSV export of the database directly to Google Drive, encrypted with a custom passphrase
- A Python script (`decrypt.py`) to decrypt backups on POSIX systems
- Amounts displayed in euros, with currency localisation disabled

Build and install with:

    ./gradlew assembleDebug
    ./gradlew installDebug

[View the Android repository](https://github.com/beldaphilippe/finance-manager-android)
