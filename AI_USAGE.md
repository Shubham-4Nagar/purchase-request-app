# AI Usage Disclosure

## Tools Used
- Claude by Anthropic (claude.ai)

## What Was AI-Assisted

| Module | What AI Helped With |
|---|---|
| Project Structure | Folder layout, file naming conventions |
| Backend Setup | Express app.js, middleware setup |
| Google OAuth | passport.js strategy configuration |
| Database Schema | Table design, relationships, indexes |
| API Routes | RESTful route structure |
| Frontend Components | React component boilerplate |
| Dashboard Layout | StatCard, Navbar, FilterBar components |
| Request Form | Form fields, validation logic |
| Approval Panel | Manager approve/reject UI |
| CSV Export | Export with filter logic |

## What I Did Manually

- Set up PostgreSQL database locally
- Configured Google Cloud Console OAuth credentials
- Created and filled .env file with real credentials
- Debugged OAuth domain restriction error
- Fixed .env.example vs .env loading issue
- Ran and tested all features end to end
- Tested Google login flow with real account
- Verified draft/submit/approve/reject workflow

## Key Prompts Used
- "Build a Mini ERP Purchase Request Module with React, Node.js, PostgreSQL"
- "Implement Google OAuth 2.0 restricted to a specific email domain"
- "Create an audit log that captures every status change"
- "Build a CSV export that respects active filters"

## Manual Testing Performed
- Google OAuth login and domain restriction
- Creating purchase requests as Draft and Submitted
- Filtering requests by status, priority, department
- Approving and rejecting requests as manager
- CSV export with active filters
- Dashboard stats updating correctly
- Audit log capturing status transitions

## Note
AI was used as a coding assistant to accelerate development.
All code was reviewed, understood, and tested manually.
