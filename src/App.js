// // import React, { useState, useEffect } from 'react';
// // import HomePage from './components/Homepage/HomePage';
// // import Login from './components/Login';
// // import Signup from './components/Signup';
// // import UserDashboard from './components/user/UserDashboard';
// // import VendorDashboard from './components/vendor/VendorDashboard';
// // import DoctorDashboard from './components/doctor/DoctorDashboard';
// // import DeliveryDashboard from './components/delivery/DeliveryDashboard';
// // import AdminLogin from './components/admin/AdminLogin';
// // import AdminDashboard from './components/admin/AdminDashboard';
// // import ReviewModal from './components/Homepage/ReviewModal';

// // import { ProfileProvider } from './components/user/ProfileContext';
// // import './App.css';

// // function App() {
// //   const [currentPage, setCurrentPage] = useState('home');
// //   const [authMode, setAuthMode] = useState('login');
// //   const [currentUser, setCurrentUser] = useState(null);
// //   const [showReviewModal, setShowReviewModal] = useState(false);
// //   const [reviews, setReviews] = useState([]);

// //   const userTypeToPageMap = {
// //     vendor: 'vendorDashboard',
// //     doctor: 'doctorDashboard',
// //     delivery: 'deliveryDashboard',
// //     admin: 'adminDashboard',
// //   };

// //   // Load reviews from localStorage on component mount
// //   useEffect(() => {
// //     const savedReviews = localStorage.getItem('quickmed-reviews');
// //     if (savedReviews) {
// //       setReviews(JSON.parse(savedReviews));
// //     }
// //   }, []);

// //   useEffect(() => {
// //     const user = localStorage.getItem('currentUser');
// //     if (user) {
// //       try {
// //         const userData = JSON.parse(user);
// //         setCurrentUser(userData);
// //         setCurrentPage(userTypeToPageMap[userData.userType] || 'dashboard');
// //       } catch (error) {
// //         console.error('Error parsing user data:', error);
// //         localStorage.removeItem('currentUser');
// //       }
// //     }
// //   }, []);

// //   const handleLoginSuccess = (user) => {
// //     setCurrentUser(user);
// //     localStorage.setItem('currentUser', JSON.stringify(user));
// //     setCurrentPage(userTypeToPageMap[user.userType] || 'dashboard');
// //   };

// //   const handleLogout = () => {
// //     localStorage.removeItem('currentUser');
// //     setCurrentUser(null);
// //     setCurrentPage('home');
// //   };

// //   const navigateToAuth = () => {
// //     setCurrentPage('auth');
// //     setAuthMode('login');
// //   };

// //   const navigateToAdmin = () => {
// //     setCurrentPage('adminAuth');
// //     setAuthMode('login');
// //   };

// //   const switchToSignup = () => setAuthMode('signup');
// //   const switchToLogin = () => setAuthMode('login');
  
// //   const handleSignupSuccess = () => {
// //     setAuthMode('login');
// //     setCurrentPage('auth');
// //   };

// //   const handleBackToHome = () => setCurrentPage('home');

// //   // NEW FUNCTION: Handle navigation to login from services
// //   const handleNavigateToLogin = () => {
// //     setCurrentPage('auth');
// //     setAuthMode('login');
// //   };

// //   // Review Modal Functions
// //   const handleWriteReview = () => {
// //     setShowReviewModal(true);
// //   };

// //   const handleReviewSubmit = (newReview) => {
// //     const reviewToAdd = {
// //       ...newReview,
// //       avatar: newReview.name.split(' ').map(n => n[0]).join('').toUpperCase(),
// //       id: Date.now()
// //     };
    
// //     const updatedReviews = [reviewToAdd, ...reviews];
// //     setReviews(updatedReviews);
// //     localStorage.setItem('quickmed-reviews', JSON.stringify(updatedReviews));
// //     setShowReviewModal(false);
// //   };

// //   const handleCloseReviewModal = () => {
// //     setShowReviewModal(false);
// //   };

// //   const renderAuthPage = () => (
// //     authMode === 'login' ? (
// //       <Login 
// //         onSwitchToSignup={switchToSignup}
// //         onLoginSuccess={handleLoginSuccess}
// //         onBackToHome={handleBackToHome}
// //       />
// //     ) : (
// //       <Signup 
// //         onSwitchToLogin={switchToLogin}
// //         onSignupSuccess={handleSignupSuccess}
// //         onBackToHome={handleBackToHome}
// //       />
// //     )
// //   );

// //   const renderPage = () => {
// //     switch (currentPage) {
// //       case 'home':
// //         return (
// //           <HomePage
// //             onNavigateToAuth={navigateToAuth}
// //             onNavigateToAdmin={navigateToAdmin}
// //             onNavigateToLogin={handleNavigateToLogin} // ADD THIS PROP
// //             onWriteReview={handleWriteReview}
// //             reviews={reviews}
// //           />
// //         );

// //       case 'auth':
// //         return renderAuthPage();

// //       case 'adminAuth':
// //         return (
// //           <AdminLogin
// //             onLoginSuccess={handleLoginSuccess}
// //             onBackToHome={handleBackToHome}
// //           />
// //         );

// //       case 'dashboard':
// //         return (
// //           <UserDashboard
// //             user={currentUser}
// //             onLogout={handleLogout}
// //             onWriteReview={handleWriteReview}
// //           />
// //         );

// //       case 'vendorDashboard':
// //         return (
// //           <VendorDashboard
// //             user={currentUser}
// //             onLogout={handleLogout}
// //           />
// //         );

// //       case 'doctorDashboard':
// //         return (
// //           <DoctorDashboard
// //             user={currentUser}
// //             onLogout={handleLogout}
// //           />
// //         );

// //       case 'deliveryDashboard':
// //         return (
// //           <DeliveryDashboard
// //             user={currentUser}
// //             onLogout={handleLogout}
// //           />
// //         );

// //       case 'adminDashboard':
// //         return (
// //           <AdminDashboard
// //             user={currentUser}
// //             onLogout={handleLogout}
// //           />
// //         );

// //       default:
// //         return (
// //           <HomePage
// //             onNavigateToAuth={navigateToAuth}
// //             onNavigateToAdmin={navigateToAdmin}
// //             onNavigateToLogin={handleNavigateToLogin} // ADD THIS PROP
// //             onWriteReview={handleWriteReview}
// //             reviews={reviews}
// //           />
// //         );
// //     }
// //   };

// //   return (
// //     <ProfileProvider>
// //       <div className="App">
// //         {renderPage()}
        
// //         {/* Review Modal */}
// //         {showReviewModal && (
// //           <ReviewModal
// //             onClose={handleCloseReviewModal}
// //             onReviewSubmit={handleReviewSubmit}
// //           />
// //         )}
// //       </div>
// //     </ProfileProvider>
// //   );
// // }

// // export default App;

// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
// import HomePage from './components/Homepage/HomePage';
// import Login from './components/Login';
// import Signup from './components/Signup';
// import UserDashboard from './components/user/UserDashboard';
// import VendorDashboard from './components/vendor/VendorDashboard';
// import DoctorDashboard from './components/doctor/DoctorDashboard';
// import DeliveryDashboard from './components/delivery/DeliveryDashboard';
// import AdminLogin from './components/admin/AdminLogin';
// import AdminDashboard from './components/admin/AdminDashboard';
// import ReviewModal from './components/Homepage/ReviewModal';
// import { ProfileProvider } from './components/user/ProfileContext';
// import './App.css';

// // Wrapper component to handle authentication and state
// const AppWrapper = () => {
//   const [currentUser, setCurrentUser] = useState(null);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [reviews, setReviews] = useState([]);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const userTypeToPageMap = {
//     vendor: '/vendor/dashboard',
//     doctor: '/doctor/dashboard',
//     delivery: '/delivery/dashboard',
//     admin: '/admin/dashboard',
//   };

//   // Load reviews from localStorage on component mount
//   useEffect(() => {
//     const savedReviews = localStorage.getItem('quickmed-reviews');
//     if (savedReviews) {
//       setReviews(JSON.parse(savedReviews));
//     }
//   }, []);

//   // Check for logged-in user on mount
//   useEffect(() => {
//     const user = localStorage.getItem('currentUser');
//     if (user) {
//       try {
//         const userData = JSON.parse(user);
//         setCurrentUser(userData);
//         // Redirect based on user type if on home page
//         if (location.pathname === '/' || location.pathname === '/home') {
//           navigate(userTypeToPageMap[userData.userType] || '/user/dashboard');
//         }
//       } catch (error) {
//         console.error('Error parsing user data:', error);
//         localStorage.removeItem('currentUser');
//       }
//     }
//   }, [location.pathname, navigate]);

//   const handleLoginSuccess = (user) => {
//     setCurrentUser(user);
//     localStorage.setItem('currentUser', JSON.stringify(user));
//     navigate(userTypeToPageMap[user.userType] || '/user/dashboard');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('currentUser');
//     setCurrentUser(null);
//     navigate('/');
//   };

//   const handleWriteReview = () => {
//     setShowReviewModal(true);
//   };

//   const handleReviewSubmit = (newReview) => {
//     const reviewToAdd = {
//       ...newReview,
//       avatar: newReview.name.split(' ').map(n => n[0]).join('').toUpperCase(),
//       id: Date.now()
//     };
    
//     const updatedReviews = [reviewToAdd, ...reviews];
//     setReviews(updatedReviews);
//     localStorage.setItem('quickmed-reviews', JSON.stringify(updatedReviews));
//     setShowReviewModal(false);
//   };

//   const handleCloseReviewModal = () => {
//     setShowReviewModal(false);
//   };

//   // Protected Route Component
//   const ProtectedRoute = ({ children, requiredUserType = null }) => {
//     if (!currentUser) {
//       return <Navigate to="/login" replace />;
//     }
    
//     if (requiredUserType && currentUser.userType !== requiredUserType) {
//       return <Navigate to="/" replace />;
//     }
    
//     return children;
//   };

//   return (
//     <ProfileProvider>
//       <div className="App">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<HomePage 
//             onNavigateToLogin={() => navigate('/login')}
//             onNavigateToAdmin={() => navigate('/admin/login')}
//             onWriteReview={handleWriteReview}
//             reviews={reviews}
//           />} />
//           <Route path="/home" element={<Navigate to="/" replace />} />
          
//           <Route path="/login" element={
//             currentUser ? (
//               <Navigate to={
//                 userTypeToPageMap[currentUser.userType] || '/user/dashboard'
//               } replace />
//             ) : (
//               <Login 
//                 onSwitchToSignup={() => navigate('/signup')}
//                 onLoginSuccess={handleLoginSuccess}
//                 onBackToHome={() => navigate('/')}
//               />
//             )
//           } />
          
//           <Route path="/signup" element={
//             currentUser ? (
//               <Navigate to={
//                 userTypeToPageMap[currentUser.userType] || '/user/dashboard'
//               } replace />
//             ) : (
//               <Signup 
//                 onSwitchToLogin={() => navigate('/login')}
//                 onSignupSuccess={() => navigate('/login')}
//                 onBackToHome={() => navigate('/')}
//               />
//             )
//           } />
          
//           <Route path="/admin/login" element={
//             currentUser?.userType === 'admin' ? (
//               <Navigate to="/admin/dashboard" replace />
//             ) : (
//               <AdminLogin
//                 onLoginSuccess={handleLoginSuccess}
//                 onBackToHome={() => navigate('/')}
//               />
//             )
//           } />

//           {/* User Dashboard */}
//           <Route path="/user/dashboard" element={
//             <ProtectedRoute requiredUserType="user">
//               <UserDashboard
//                 user={currentUser}
//                 onLogout={handleLogout}
//                 onWriteReview={handleWriteReview}
//               />
//             </ProtectedRoute>
//           } />

//           {/* Vendor Dashboard */}
//           <Route path="/vendor/dashboard" element={
//             <ProtectedRoute requiredUserType="vendor">
//               <VendorDashboard
//                 user={currentUser}
//                 onLogout={handleLogout}
//               />
//             </ProtectedRoute>
//           } />

//           {/* Doctor Dashboard */}
//           <Route path="/doctor/dashboard" element={
//             <ProtectedRoute requiredUserType="doctor">
//               <DoctorDashboard
//                 user={currentUser}
//                 onLogout={handleLogout}
//               />
//             </ProtectedRoute>
//           } />

//           {/* Delivery Dashboard */}
//           <Route path="/delivery/dashboard" element={
//             <ProtectedRoute requiredUserType="delivery">
//               <DeliveryDashboard
//                 user={currentUser}
//                 onLogout={handleLogout}
//               />
//             </ProtectedRoute>
//           } />

//           {/* Admin Dashboard */}
//           <Route path="/admin/dashboard" element={
//             <ProtectedRoute requiredUserType="admin">
//               <AdminDashboard
//                 user={currentUser}
//                 onLogout={handleLogout}
//               />
//             </ProtectedRoute>
//           } />

//           {/* Catch all route - redirect to home */}
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
        
//         {/* Review Modal */}
//         {showReviewModal && (
//           <ReviewModal
//             onClose={handleCloseReviewModal}
//             onReviewSubmit={handleReviewSubmit}
//           />
//         )}
//       </div>
//     </ProfileProvider>
//   );
// };

// function App() {
//   return (
//     <Router>
//       <AppWrapper />
//     </Router>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import HomePage from './components/Homepage/HomePage';
import Login from './components/Login';
import Signup from './components/Signup';
import UserDashboard from './components/user/UserDashboard';
import VendorDashboard from './components/vendor/VendorDashboard';
import DoctorDashboard from './components/doctor/DoctorDashboard';
import DeliveryDashboard from './components/delivery/DeliveryDashboard';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import ReviewModal from './components/Homepage/ReviewModal';
import { ProfileProvider } from './components/user/ProfileContext';
import './App.css';

// Main App Wrapper Component
const AppWrapper = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const userTypeToPageMap = {
    vendor: '/vendor/dashboard',
    doctor: '/doctor/dashboard',
    delivery: '/delivery/dashboard',
    admin: '/admin/dashboard',
    user: '/user/dashboard'
  };

  // Load reviews from localStorage on component mount
  useEffect(() => {
    const savedReviews = localStorage.getItem('quickmed-reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, []);

  // Check for logged-in user on mount and route changes
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      try {
        const userData = JSON.parse(user);
        setCurrentUser(userData);
        
        // Prevent redirecting if already on correct user route
        if (location.pathname === '/' || location.pathname === '/home') {
          const redirectPath = userTypeToPageMap[userData.userType] || '/user/dashboard';
          navigate(redirectPath);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('currentUser');
      }
    }
  }, [location.pathname, navigate]);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    navigate(userTypeToPageMap[user.userType] || '/user/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    navigate('/');
  };

  const handleWriteReview = () => {
    setShowReviewModal(true);
  };

  const handleReviewSubmit = (newReview) => {
    const reviewToAdd = {
      ...newReview,
      avatar: newReview.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      id: Date.now()
    };
    
    const updatedReviews = [reviewToAdd, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('quickmed-reviews', JSON.stringify(updatedReviews));
    setShowReviewModal(false);
  };

  const handleCloseReviewModal = () => {
    setShowReviewModal(false);
  };

  // Protected Route Component
  const ProtectedRoute = ({ children, requiredUserType = null }) => {
    if (!currentUser) {
      return <Navigate to="/login" replace />;
    }
    
    if (requiredUserType && currentUser.userType !== requiredUserType) {
      return <Navigate to="/" replace />;
    }
    
    return children;
  };

  // User Route Handler Component
  const UserRouteHandler = () => {
    // Extract the view from the URL
    const path = location.pathname;
    const segments = path.split('/');
    
    // Check if we're on a valid user route
    const validUserRoutes = [
      'dashboard', 'profile', 'appointments', 'orders', 'medicine',
      'products', 'cart', 'consultation', 'live-tracking', 'notifications',
      'pregnancy-care', 'lab-tests', 'health-records', 'blood-bank', 'baby-care'
    ];
    
    // Default to dashboard if no valid route
    const currentRoute = segments[segments.length - 1];
    const isValidRoute = validUserRoutes.includes(currentRoute);
    
    return (
      <ProtectedRoute requiredUserType="user">
        <UserDashboard 
          user={currentUser}
          onLogout={handleLogout}
          onWriteReview={handleWriteReview}
        />
      </ProtectedRoute>
    );
  };

  return (
    <ProfileProvider>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <HomePage 
              onNavigateToLogin={() => navigate('/login')}
              onNavigateToAdmin={() => navigate('/admin/login')}
              onWriteReview={handleWriteReview}
              reviews={reviews}
            />
          } />
          <Route path="/home" element={<Navigate to="/" replace />} />
          
          <Route path="/login" element={
            currentUser ? (
              <Navigate to={userTypeToPageMap[currentUser.userType] || '/user/dashboard'} replace />
            ) : (
              <Login 
                onSwitchToSignup={() => navigate('/signup')}
                onLoginSuccess={handleLoginSuccess}
                onBackToHome={() => navigate('/')}
              />
            )
          } />
          
          <Route path="/signup" element={
            currentUser ? (
              <Navigate to={userTypeToPageMap[currentUser.userType] || '/user/dashboard'} replace />
            ) : (
              <Signup 
                onSwitchToLogin={() => navigate('/login')}
                onSignupSuccess={() => navigate('/login')}
                onBackToHome={() => navigate('/')}
              />
            )
          } />
          
          <Route path="/admin/login" element={
            currentUser?.userType === 'admin' ? (
              <Navigate to="/admin/dashboard" replace />
            ) : (
              <AdminLogin
                onLoginSuccess={handleLoginSuccess}
                onBackToHome={() => navigate('/')}
              />
            )
          } />

          {/* User Routes - ALL user routes go to the same handler */}
          <Route path="/user/*" element={<UserRouteHandler />} />
          <Route path="/user/dashboard/*" element={<UserRouteHandler />} />
          <Route path="/user/profile" element={<UserRouteHandler />} />
          <Route path="/user/consultation" element={<UserRouteHandler />} />
          <Route path="/user/appointments" element={<UserRouteHandler />} />
          <Route path="/user/orders" element={<UserRouteHandler />} />
          <Route path="/user/medicine" element={<UserRouteHandler />} />
          <Route path="/user/products" element={<UserRouteHandler />} />
          <Route path="/user/cart" element={<UserRouteHandler />} />
          <Route path="/user/live-tracking" element={<UserRouteHandler />} />
          <Route path="/user/notifications" element={<UserRouteHandler />} />
          <Route path="/user/pregnancy-care" element={<UserRouteHandler />} />
          <Route path="/user/baby-care" element={<UserRouteHandler />} />
          <Route path="/user/lab-tests" element={<UserRouteHandler />} />
          <Route path="/user/health-records" element={<UserRouteHandler />} />
          <Route path="/user/blood-bank" element={<UserRouteHandler />} />

          {/* Vendor Dashboard */}
          <Route path="/vendor/dashboard" element={
            <ProtectedRoute requiredUserType="vendor">
              <VendorDashboard
                user={currentUser}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          } />

          {/* Doctor Dashboard */}
          <Route path="/doctor/dashboard" element={
            <ProtectedRoute requiredUserType="doctor">
              <DoctorDashboard
                user={currentUser}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          } />

          {/* Delivery Dashboard */}
          <Route path="/delivery/dashboard" element={
            <ProtectedRoute requiredUserType="delivery">
              <DeliveryDashboard
                user={currentUser}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          } />

          {/* Admin Dashboard */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredUserType="admin">
              <AdminDashboard
                user={currentUser}
                onLogout={handleLogout}
              />
            </ProtectedRoute>
          } />

          {/* Catch all route - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        {/* Review Modal */}
        {showReviewModal && (
          <ReviewModal
            onClose={handleCloseReviewModal}
            onReviewSubmit={handleReviewSubmit}
          />
        )}
      </div>
    </ProfileProvider>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;