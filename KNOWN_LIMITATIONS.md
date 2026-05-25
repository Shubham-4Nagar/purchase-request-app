# Known Limitations & Future Improvements

## Current Limitations

### Authentication
- Google OAuth only works with whitelisted test users in development mode
- No session persistence across server restarts (in-memory sessions)

### Features Not Implemented
- Date range filter (marked as optional bonus in requirements)
- Email notifications when request is approved or rejected
- File/image attachments for purchase requests
- Pagination on request lists (loads all at once)
- Edit or delete a Draft request

### UI / UX
- Not fully mobile responsive
- No loading skeletons while data fetches
- No confirmation dialog before approve/reject

### Security
- Sessions stored in memory (should use Redis in production)
- No rate limiting on API endpoints

## Future Improvements (Given More Time)

| Improvement | Priority |
|---|---|
| Email notifications via Nodemailer | High |
| Mobile responsive design | High |
| Pagination on all list views | Medium |
| Date range filter | Medium |
| Edit/delete draft requests | Medium |
| Redis for session storage | Medium |
| Role management UI for admins | Low |
| Dashboard charts with Chart.js | Low |
| Attachment support for requests | Low |
| Unit and integration tests | High |

## Time Spent
- Backend setup and API: ~4 hours
- Frontend UI and components: ~5 hours  
- Google OAuth and debugging: ~2 hours
- Database schema and testing: ~1 hour
- Documentation: ~1 hour
