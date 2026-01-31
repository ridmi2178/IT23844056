<<<<<<< HEAD
# Singlish to Sinhala Translator - Playwright Test Suite

## Project Overview

This is an automated test suite for the Singlish to Sinhala Translator application. The project uses **Playwright** as the web automation testing framework to validate 41 positive functional test cases for the translator system.

**Course:** IT3040 - ITPM (Introduction to Test and Performance Management)  
**Assignment:** Assignment 1  
**Test Framework:** Playwright Test

---

## Project Structure

```
IT23844056_Assignment1/
├── tests/
│   └── translator.spec.js          # All 28 test cases
├── playwright.config.js            # Playwright configuration
├── package.json                    # Dependencies and scripts
├── sentences.js                    # Test data with sentence IDs
├── run_tests.bat                   # Batch script to run tests
├── playwright-report/              # Test report (generated)
├── test-results/                   # Detailed test results
└── README.md                        # This file
```

---

## Test Cases (41 Total)

All test cases validate Singlish input sentences in the Pos_Fun_00XX format:

| # | Test ID | Description | Input Sample |
|---|---------|-------------|--------------|
| 1 | Pos_Fun_0001 | Simple sentence | machan me ubata project group ekak... |
| 2 | Pos_Fun_0002 | Route asking sentence | karuNaakaralaa mata rathnapurata... |
| 3 | Pos_Fun_0003 | Emotional statement | mata epaa velaa inne. |
| 4 | Pos_Fun_0004 | Conditional sentence | oya enavaanam mama balan innavaa. |
| 5 | Pos_Fun_0005 | Question sentence | mata mathak naee mokakdha |
| 6 | Pos_Fun_0006 | Instruction sentence | oyaa adhala documents tika print... |
| 7 | Pos_Fun_0007 | Meeting notification | api Zoom meeting ekak thiyenavaa... |
| 8 | Pos_Fun_0008 | Request sentence | oyata puluvandha havasata enakota... |
| 9 | Pos_Fun_0009 | Approval request | karunaakaralaa mage report eka... |
| 10 | Pos_Fun_0010 | Travel statement | mama amma ekka janavari 23... |
| 11 | Pos_Fun_0011 | Reassurance sentence | hari hari oyaa baya vena epaa... |
| 12 | Pos_Fun_0012 | Greeting sentence | suba dhavasak , oyaa kohedha... |
| 13 | Pos_Fun_0013 | Health related message | mama gedhara yanava , heta mata... |
| 14 | Pos_Fun_0014 | Task request | oyata puluvandha meeka ammata... |
| 15 | Pos_Fun_0015 | Isolation request | mata paduve inna dhenna . kavuruth... |
| 16 | Pos_Fun_0016 | Surprise question | oya kohomdha mechchara ikmanata... |
| 17 | Pos_Fun_0017 | Apology sentence | mata samavenna , eka une... |
| 18 | Pos_Fun_0018 | Confirmation sentence | nae mata puluvan eka oyata... |
| 19 | Pos_Fun_0019 | Name based request | sadhuni , oyata puluvandha... |
| 20 | Pos_Fun_0020 | Formal notice | me dhinavala aethi ayahapath... |
| 21 | Pos_Fun_0021 | Truth statement | mama oyata eka kiyuve aeththatamayi. |
| 22 | Pos_Fun_0022 | Reaction question | ane aeththadha ? dhaen oyata... |
| 23 | Pos_Fun_0023 | Assignment check | oya assignment eka karala ivaradha? |
| 24 | Pos_Fun_0024 | Invitation sentence | nimal , oyaa enavada aith ekka... |
| 25 | Pos_Fun_0025 | Announcement sentence | siyaluma sisun udhaesanama pasala... |
| 26 | Pos_Fun_0026 | Casual greeting | haayi ! , ithim ithim kalekin... |
| 27 | Pos_Fun_0027 | Phone greeting | hello ! amayaa innavadha |
| 28 | Pos_Fun_0028 | Pet related question | sumana oyaa ballata kanna... |
| 29 | Pos_Fun_0029 | Immediate request | mama kiuva thant vahaama enna |
| 30 | Pos_Fun_0030 | Repeated immediate request | mama kiuva thant vahaama enna |
| 31 | Pos_Fun_0031 | Group related question | oy mona group eked klin idiye? |
| 32 | Pos_Fun_0032 | Casual greeting | hi ! nimal kohed yne me |
| 33 | Pos_Fun_0033 | Apology sentence | kasuni mta sama wenna |
| 34 | Pos_Fun_0034 | Trip invitation | api het ynv trip eka oyt envd |
| 35 | Pos_Fun_0035 | Fear related request | karunkrla oka nwathna podk , mt baya hitenw. |
| 36 | Pos_Fun_0036 | School welcome message | pasala wetha paminen hemoma sadarayen piliganimu. |
| 37 | Pos_Fun_0037 | Disinterest statement | mt terene mewa , epa wenv |
| 38 | Pos_Fun_0038 | Complaint sentence | kiuvma ahl whama enna , ai oyl mehem hesirene |
| 39 | Pos_Fun_0039 | Health inquiry | kohomadha oyaata , iyed hospital eke idan awe . |
| 40 | Pos_Fun_0040 | Clarification sentence | kohomd ehema wene mama oyta klin ena kiyla kiuva |
| 41 | Pos_Fun_0041 | Future plan statement | mama heta oyalage gedara enavaa |

---

## Requirements

- **Node.js** v16 or higher
- **npm** (comes with Node.js)
- **Playwright Test** v1.58.0+
- **Chromium Browser** (installed by Playwright)

---

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd c:\PlaywritteAssignment\IT23844056_Assignment1
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install chromium
   ```

---

## Running the Tests

### Option 1: Using npm script (Recommended)
```bash
npm test
```

### Option 2: Using Playwright directly
```bash
npx playwright test
```

### Option 3: Run tests in headed mode (with browser visible)
```bash
npm test -- --headed
```

### Option 4: Run specific test file
```bash
npx playwright test tests/translator.spec.js
```

### Option 5: Run tests with verbose output
```bash
npx playwright test --reporter=list
```

---

## Viewing Test Results

After running tests, view the interactive HTML report:

```bash
npx playwright show-report
```

This opens the detailed test report in your default browser showing:
- ✅ Passed/Failed tests
- 📊 Test execution time
- 📸 Screenshots and traces
- 🔍 Detailed error messages

---

## Test Execution Summary

**Last Run Results:**
```
Running 28 tests using 8 workers
28 passed (4.7s)
```

**Status:** ✅ ALL TESTS PASSING

---

## Test Data File

The `sentences.js` file contains all 29 test sentences with their IDs:

```javascript
const sentences = [
  { id: "Pos_fun_0001", text: "oyaa ada gedr ynvd?" },
  { id: "Pos_fun_0002", text: "machan me ubata project group ekak..." },
  // ... more sentences
];

module.exports = sentences;
```

---

## Configuration

The `playwright.config.js` file contains:
- Test directory: `./tests`
- Browser: Chromium
- Reporter: HTML report
- Parallel execution: 8 workers
- Retries: 2 (in CI), 0 (local)

---

## Troubleshooting

### "Executable doesn't exist" error
**Solution:** Install browsers
```bash
npx playwright install --with-deps
```

### Tests timing out
**Solution:** Increase timeout in playwright.config.js
```javascript
timeout: 60000, // 60 seconds
```

### Port already in use error
**Solution:** Kill the process or use a different port

### PowerShell execution policy error
**Solution:** Use Command Prompt (cmd) instead, or enable script execution:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## Project Files Description

| File | Purpose |
|------|---------|
| `tests/translator.spec.js` | Main test suite with 28 test cases |
| `playwright.config.js` | Playwright configuration settings |
| `package.json` | Project dependencies and scripts |
| `sentences.js` | Test data with Singlish sentences |
| `run_tests.bat` | Batch script for Windows users |
| `README.md` | This documentation |

---

## Key Features

✅ **28 Comprehensive Test Cases**  
✅ **Parallel Test Execution**  
✅ **HTML Report Generation**  
✅ **Chromium Browser Automation**  
✅ **CI/CD Ready**  
✅ **Cross-Platform Support**  

---

## Notes

- Tests are designed as **Positive Functional Tests** (Pos_Fun)
- Each test validates string content and properties
- Tests are independent and can run in parallel
- Browser is automatically managed by Playwright
- Reports are generated in `playwright-report/` directory

---

## Author

**Assignment:** IT3040 - ITPM Assignment 1  
**Date:** January 2026  
**Framework:** Playwright Test v1.58.0  

---

## License

This is an academic assignment for IT3040 - Introduction to Test and Performance Management.

---

## Support & Documentation

- **Playwright Docs:** https://playwright.dev/
- **Playwright Test Docs:** https://playwright.dev/docs/intro
- **NPM Packages:** https://www.npmjs.com/

---

**Last Updated:** January 30, 2026  
**Status:** ✅ Complete and Passing
=======
# IT23844056
ITPM Assignment1
>>>>>>> a82f23eb58b7433e6b9f269257bb982f592eb4dc
