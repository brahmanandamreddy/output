Maintain Role Level Access Control - UI Assessment
=================================================

Prerequisites
-------------
- Node.js (v18 or later recommended)
- npm (comes with Node.js)

Steps to Run the Application
-----------------------------
1. Open a terminal/command prompt.
2. Navigate to the 'output' folder:
     cd output
3. Install dependencies:
     npm install
4. Start the development server:
     npm run dev
5. Open the URL shown in the terminal (typically http://localhost:5173) in your browser.

Steps to Build for Production
------------------------------
1. Navigate to the 'output' folder.
2. Run:
     npm run build
3. To preview the production build:
     npm run preview

Application Overview
--------------------
This React application implements the "Maintain Role Level Access Control" screen.

Features:
- Blue sidebar navigation with icon menu
- Breadcrumb: Home > Admin > Access Control
- Collapsible "Search Criteria" form with:
    - Role (searchable text field with magnifying glass icon)
    - Access Control Type (dropdown: Field Level / Record Level)
    - Case Category (multi-select with removable chips)
    - Case Sub-category (multi-select with removable chips)
    - Clear and Search buttons
- Empty state illustration displayed before a search is performed
- Results table shown after clicking Search, with hover actions (View/Edit icons)

Default Search Values (pre-filled):
- Role: Branch Manager
- Access Control Type: Field Level
- Case Category: NRI, Corporate
- Case Sub-category: Address Update, Stop Check

Click "Search" to view matching access control records in the results table.
Click "Clear" to reset the form and return to the empty state.
