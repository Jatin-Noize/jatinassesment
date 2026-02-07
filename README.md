A React application demonstrating authentication, API integration, and responsive UI design.

## Features

- 📱 Phone number authentication with validation
- 👥 User list with real-time search
- 🔍 Detailed user information view
- 💾 Persistent login state using localStorage
- 🎨 Clean UI with Material-UI
- ✅ Unit tests with Jest and React Testing Library

## Tech Stack

- React 18
- React Router v6
- Material-UI
- Context API for state management
- JSONPlaceholder API
- Jest & React Testing Library

## Installation

1. Clone the repository:
   ```bash
   git clone 
   cd react-demo-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Usage

### Login
- Use phone number: `+254712345678`
- This is a mock authentication system

### Main Page
- Browse the list of users
- Use the search bar to filter by name or email
- Click any user card to view details

### Detail Page
- View comprehensive user information
- Click "Back to List" to return

## Testing

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── services/        # API service layer
├── context/         # React Context for auth
├── utils/           # Utility functions
└── __tests__/       # Test files
```

## Key Features Implemented

- ✅ Functional components with Hooks
- ✅ React Router for navigation
- ✅ Context API for state management
- ✅ API integration with error handling
- ✅ Form validation
- ✅ Responsive design
- ✅ Loading states
- ✅ Unit tests
- ✅ localStorage persistence

## Future Enhancements

- Add pagination for large datasets
- Implement more comprehensive testing
- Add dark mode support
- Enhanced error boundary handling
```

---

## Phase 7: Run and Test

### Step 18: Start Development Server
```bash
npm start
```

### Step 19: Run Tests
```bash
npm test
```

### Step 20: Build for Production
```bash
npm run build
```

---

## Key Points to Remember

✅ **Component Structure**: Keep components small and focused
✅ **State Management**: Use Context API for global state (authentication)
✅ **Error Handling**: Always handle loading and error states
✅ **Validation**: Validate user input before processing
✅ **Routing**: Protect routes that require authentication
✅ **API Calls**: Separate API logic into a service layer
✅ **Testing**: Test critical user flows and utility functions
✅ **localStorage**: Persist authentication state across sessions

---

## Testing Checklist

- [ ] Login with valid phone number (+254712345678)
- [ ] Login with invalid phone number (should show error)
- [ ] Search functionality on main page
- [ ] Click on user card navigates to detail page
- [ ] Detail page shows all user information
- [ ] Back button returns to main page
- [ ] Logout clears authentication
- [ ] Refresh page maintains login state
- [ ] Run `npm test` - all tests pass

---

## Submission Checklist

- [ ] Code is clean and well-commented
- [ ] All required pages implemented
- [ ] Search functionality works
- [ ] API integration complete
- [ ] At least one unit test included
- [ ] README file is comprehensive
- [ ] Code pushed to GitHub
- [ ] Application runs without errors

---

## Common Issues & Solutions

**Issue**: Phone validation not working
- Check regex pattern in `validation.js`
- Ensure format is exactly `+254XXXXXXXXX`

**Issue**: Routes not working after refresh
- Add `_redirects` file for deployment (Netlify/Vercel)
- Configure server to handle client-side routing

**Issue**: API calls failing
- Check network tab for errors
- Verify JSONPlaceholder API is accessible

**Issue**: Tests failing
- Ensure all dependencies installed
- Check import paths are correct
- Verify test environment setup

---

## Time Estimate

- **Setup & Configuration**: 30 minutes
- **Authentication & Routing**: 45 minutes
- **Main Page & Components**: 60 minutes
- **Detail Page**: 30 minutes
- **Testing**: 30 minutes
- **Documentation & Polish**: 30 minutes

**Total**: ~3.5 hours

Good luck with your implementation! 🚀