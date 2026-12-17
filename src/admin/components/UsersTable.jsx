// // // import React, {
// // //     useCallback,
// // //     useEffect,
// // //     useState,
// // // } from "react";

// // // import axios from "axios";

// // // import {
// // //     FiEdit2,
// // //     FiTrash2,
// // //     FiUserX,
// // //     FiUserCheck,
// // //     FiChevronLeft,
// // //     FiChevronRight,
// // // } from "react-icons/fi";

// // // const ITEMS_PER_PAGE = 10;

// // // const API_URL =
// // //     process.env.REACT_APP_API_URL;

// // // const UsersTable = ({
// // //     search = "",
// // //     status = "all",
// // //     sort = "newest",
// // // }) => {

// // //     /*
// // //     ========================================
// // //     STATE
// // //     ========================================
// // //     */

// // //     const [users, setUsers] = useState([]);

// // //     const [currentPage, setCurrentPage] =
// // //         useState(1);

// // //     const [totalPages, setTotalPages] =
// // //         useState(1);

// // //     const [totalUsers, setTotalUsers] =
// // //         useState(0);

// // //     const [loading, setLoading] =
// // //         useState(true);

// // //     const [actionLoading, setActionLoading] =
// // //         useState(null);


// // //     /*
// // //     ========================================
// // //     GET ADMIN TOKEN
// // //     ========================================
// // //     */

// // //     const getToken = () => {
// // //         return (
// // //             localStorage.getItem(
// // //                 "adminToken"
// // //             ) ||
// // //             localStorage.getItem(
// // //                 "token"
// // //             )
// // //         );
// // //     };


// // //     /*
// // //     ========================================
// // //     FETCH USERS
// // //     ========================================
// // //     */

// // //     const fetchUsers = useCallback(
// // //         async () => {

// // //             try {

// // //                 setLoading(true);

// // //                 const token =
// // //                     getToken();

// // //                 const response =
// // //                     await axios.get(
// // //                         `${API_URL}/api/admin/users`,
// // //                         {
// // //                             params: {
// // //                                 search,
// // //                                 status,
// // //                                 sort,
// // //                                 page:
// // //                                     currentPage,
// // //                                 limit:
// // //                                     ITEMS_PER_PAGE,
// // //                             },

// // //                             headers: {
// // //                                 Authorization:
// // //                                     `Bearer ${token}`,
// // //                             },
// // //                         }
// // //                     );

// // //                 if (
// // //                     response.data.success
// // //                 ) {

// // //                     const fetchedUsers =
// // //                         response.data.users ||
// // //                         [];

// // //                     const pagination =
// // //                         response.data
// // //                             .pagination || {};

// // //                     setUsers(
// // //                         fetchedUsers
// // //                     );

// // //                     setTotalPages(
// // //                         pagination.totalPages ||
// // //                         1
// // //                     );

// // //                     setTotalUsers(
// // //                         pagination.totalUsers ||
// // //                         0
// // //                     );
// // //                 }

// // //             } catch (error) {

// // //                 console.error(
// // //                     "Failed to fetch users:",
// // //                     error
// // //                 );

// // //                 setUsers([]);

// // //                 setTotalPages(1);

// // //                 setTotalUsers(0);

// // //             } finally {

// // //                 setLoading(false);

// // //             }

// // //         },
// // //         [
// // //             search,
// // //             status,
// // //             sort,
// // //             currentPage,
// // //         ]
// // //     );


// // //     /*
// // //     ========================================
// // //     RESET PAGE WHEN FILTER CHANGES
// // //     ========================================
// // //     */

// // //     useEffect(() => {

// // //         setCurrentPage(1);

// // //     }, [
// // //         search,
// // //         status,
// // //         sort,
// // //     ]);


// // //     /*
// // //     ========================================
// // //     LOAD USERS
// // //     ========================================
// // //     */

// // //     useEffect(() => {

// // //         fetchUsers();

// // //     }, [
// // //         fetchUsers,
// // //     ]);


// // //     /*
// // //     ========================================
// // //     FORMAT CURRENCY
// // //     ========================================
// // //     */

// // //     const formatCurrency = (
// // //         amount
// // //     ) => {

// // //         return `₦${Number(
// // //             amount || 0
// // //         ).toLocaleString(
// // //             "en-NG"
// // //         )}`;

// // //     };


// // //     /*
// // //     ========================================
// // //     FORMAT DATE
// // //     ========================================
// // //     */

// // //     const formatDate = (
// // //         date
// // //     ) => {

// // //         if (!date) {
// // //             return "-";
// // //         }

// // //         const parsedDate =
// // //             new Date(date);

// // //         if (
// // //             Number.isNaN(
// // //                 parsedDate.getTime()
// // //             )
// // //         ) {
// // //             return "-";
// // //         }

// // //         return parsedDate.toLocaleDateString(
// // //             "en-GB",
// // //             {
// // //                 day: "numeric",
// // //                 month: "short",
// // //                 year: "numeric",
// // //             }
// // //         );

// // //     };


// // //     /*
// // //     ========================================
// // //     BAN / UNBAN USER
// // //     ========================================
// // //     */

// // //     const handleToggleBan =
// // //         async (user) => {

// // //             try {

// // //                 setActionLoading(
// // //                     user.id
// // //                 );

// // //                 const token =
// // //                     getToken();

// // //                 const response =
// // //                     await axios.patch(
// // //                         `${API_URL}/api/admin/users/${user.id}/toggle-ban`,
// // //                         {},
// // //                         {
// // //                             headers: {
// // //                                 Authorization:
// // //                                     `Bearer ${token}`,
// // //                             },
// // //                         }
// // //                     );

// // //                 if (
// // //                     response.data.success
// // //                 ) {

// // //                     /*
// // //                     Refresh the current
// // //                     page after changing
// // //                     the user's status.
// // //                     */

// // //                     await fetchUsers();

// // //                 }

// // //             } catch (error) {

// // //                 console.error(
// // //                     "Failed to update user status:",
// // //                     error
// // //                 );

// // //                 alert(
// // //                     error.response?.data
// // //                         ?.message ||
// // //                     "Failed to update user status"
// // //                 );

// // //             } finally {

// // //                 setActionLoading(
// // //                     null
// // //                 );

// // //             }

// // //         };


// // //     /*
// // //     ========================================
// // //     DELETE USER
// // //     ========================================
// // //     */

// // //     const handleDelete =
// // //         async (user) => {

// // //             const confirmed =
// // //                 window.confirm(
// // //                     `Are you sure you want to delete ${user.username}? This action cannot be undone.`
// // //                 );

// // //             if (!confirmed) {
// // //                 return;
// // //             }

// // //             try {

// // //                 setActionLoading(
// // //                     user.id
// // //                 );

// // //                 const token =
// // //                     getToken();

// // //                 const response =
// // //                     await axios.delete(
// // //                         `${API_URL}/api/admin/users/${user.id}`,
// // //                         {
// // //                             headers: {
// // //                                 Authorization:
// // //                                     `Bearer ${token}`,
// // //                             },
// // //                         }
// // //                     );

// // //                 if (
// // //                     response.data.success
// // //                 ) {

// // //                     /*
// // //                     If this was the last
// // //                     user on the current
// // //                     page, move to the
// // //                     previous page.
// // //                     */

// // //                     if (
// // //                         users.length === 1 &&
// // //                         currentPage > 1
// // //                     ) {

// // //                         setCurrentPage(
// // //                             (prev) =>
// // //                                 prev - 1
// // //                         );

// // //                     } else {

// // //                         await fetchUsers();

// // //                     }

// // //                 }

// // //             } catch (error) {

// // //                 console.error(
// // //                     "Failed to delete user:",
// // //                     error
// // //                 );

// // //                 alert(
// // //                     error.response?.data
// // //                         ?.message ||
// // //                     "Failed to delete user"
// // //                 );

// // //             } finally {

// // //                 setActionLoading(
// // //                     null
// // //                 );

// // //             }

// // //         };


// // //     /*
// // //     ========================================
// // //     EDIT USER
// // //     ========================================
// // //     */

// // //     const handleEdit = (
// // //         user
// // //     ) => {

// // //         console.log(
// // //             "Edit user:",
// // //             user
// // //         );

// // //         /*
// // //         Edit functionality can
// // //         be connected when the
// // //         backend update-user
// // //         endpoint is available.
// // //         */

// // //     };


// // //     /*
// // //     ========================================
// // //     LOADING STATE
// // //     ========================================
// // //     */

// // //    /*
// // // ========================================
// // // LOADING STATE
// // // ========================================
// // // */

// // // if (loading) {

// // //     return (

// // //         <div className="tx-table">

// // //             {/* =========================
// // //                 TABLE HEADER
// // //             ========================= */}

// // //             <div className="tx-table-head users-head">

// // //                 <span>
// // //                     User
// // //                 </span>

// // //                 <span>
// // //                     Balance
// // //                 </span>

// // //                 <span>
// // //                     Total Deposit
// // //                 </span>

// // //                 <span>
// // //                     Status
// // //                 </span>

// // //                 <span>
// // //                     Joined
// // //                 </span>

// // //                 <span>
// // //                     Actions
// // //                 </span>

// // //             </div>


// // //             {/* =========================
// // //                 SKELETON LOADING
// // //             ========================= */}

// // //             {Array.from({ length: 5 }).map(
// // //                 (_, index) => (

// // //                     <div
// // //                         className="tx-row users-row users-skeleton"
// // //                         key={index}
// // //                     >

// // //                         {/* =====================
// // //                             USER
// // //                         ===================== */}

// // //                         <div className="tx-info">

// // //                             <div className="user-details">

// // //                                 <div className="users-skeleton-item users-skeleton-title" />

// // //                                 <div className="users-skeleton-item users-skeleton-text" />

// // //                             </div>

// // //                         </div>


// // //                         {/* =====================
// // //                             BALANCE
// // //                         ===================== */}

// // //                         <div className="user-balance">

// // //                             <div className="users-skeleton-item users-skeleton-balance" />

// // //                         </div>


// // //                         {/* =====================
// // //                             TOTAL DEPOSIT
// // //                         ===================== */}

// // //                         <div className="user-deposit">

// // //                             <div className="users-skeleton-item users-skeleton-deposit" />

// // //                         </div>


// // //                         {/* =====================
// // //                             STATUS
// // //                         ===================== */}

// // //                         <div className="tx-status-wrapper">

// // //                             <div className="users-skeleton-item users-skeleton-status" />

// // //                         </div>


// // //                         {/* =====================
// // //                             JOINED
// // //                         ===================== */}

// // //                         <div className="tx-date">

// // //                             <div className="users-skeleton-item users-skeleton-date" />

// // //                         </div>


// // //                         {/* =====================
// // //                             ACTIONS
// // //                         ===================== */}

// // //                         <div className="user-actions">

// // //                             <div className="users-skeleton-item users-skeleton-action" />

// // //                             <div className="users-skeleton-item users-skeleton-action" />

// // //                             <div className="users-skeleton-item users-skeleton-action" />

// // //                         </div>

// // //                     </div>

// // //                 )
// // //             )}

// // //         </div>

// // //     );

// // // }

// // //     /*
// // //     ========================================
// // //     EMPTY STATE
// // //     ========================================
// // //     */

// // //     if (!users.length) {

// // //         return (
// // //             <div className="tx-table">

// // //                 <div className="users-empty">

// // //                     <p>
// // //                         No users found.
// // //                     </p>

// // //                 </div>


// // //                 <div className="users-pagination">

// // //                     <p className="pagination-text">
// // //                         Showing 0 of 0 users
// // //                     </p>

// // //                 </div>

// // //             </div>
// // //         );

// // //     }


// // //     /*
// // //     ========================================
// // //     MAIN TABLE
// // //     ========================================
// // //     */

// // //     return (

// // //         <div className="tx-table">

// // //             {/* =========================
// // //                 TABLE HEADER
// // //             ========================= */}

// // //             <div className="tx-table-head users-head">

// // //                 <span>
// // //                     User
// // //                 </span>

// // //                 <span>
// // //                     Balance
// // //                 </span>

// // //                 <span>
// // //                     Total Deposit
// // //                 </span>

// // //                 <span>
// // //                     Status
// // //                 </span>

// // //                 <span>
// // //                     Joined
// // //                 </span>

// // //                 <span>
// // //                     Actions
// // //                 </span>

// // //             </div>


// // //             {/* =========================
// // //                 USERS
// // //             ========================= */}

// // //             {users.map(
// // //                 (user) => {

// // //                     const isBanned =
// // //                         user.banned === true;

// // //                     const isLoading =
// // //                         actionLoading ===
// // //                         user.id;

// // //                     return (

// // //                         <div
// // //                             className="tx-row users-row"
// // //                             key={user.id}
// // //                         >

// // //                             {/* =====================
// // //                                 USER
// // //                             ===================== */}

// // //                             <div className="tx-info">

// // //                                 <div className="user-details">

// // //                                     <h4>
// // //                                         {
// // //                                             user.username ||
// // //                                             "Unknown User"
// // //                                         }
// // //                                     </h4>

// // //                                     <p className="user-email">
// // //                                         {
// // //                                             user.email ||
// // //                                             "-"
// // //                                         }
// // //                                     </p>

// // //                                 </div>

// // //                             </div>


// // //                             {/* =====================
// // //                                 BALANCE
// // //                             ===================== */}

// // //                             <div className="user-balance">

// // //                                 {
// // //                                     formatCurrency(
// // //                                         user.balance
// // //                                     )
// // //                                 }

// // //                             </div>


// // //                             {/* =====================
// // //                                 TOTAL DEPOSIT
// // //                             ===================== */}

// // //                             <div className="user-deposit">

// // //                                 {
// // //                                     formatCurrency(
// // //                                         user.totalDeposit
// // //                                     )
// // //                                 }

// // //                             </div>


// // //                             {/* =====================
// // //                                 STATUS
// // //                             ===================== */}

// // //                             <div className="tx-status-wrapper">

// // //                                 <span
// // //                                     className={`tx-status ${
// // //                                         isBanned
// // //                                             ? "banned"
// // //                                             : "active"
// // //                                     }`}
// // //                                 >

// // //                                     {
// // //                                         isBanned
// // //                                             ? "Banned"
// // //                                             : "Active"
// // //                                     }

// // //                                 </span>

// // //                             </div>


// // //                             {/* =====================
// // //                                 JOINED
// // //                             ===================== */}

// // //                             <div className="tx-date">

// // //                                 <span>
// // //                                     {
// // //                                         formatDate(
// // //                                             user.joined
// // //                                         )
// // //                                     }
// // //                                 </span>

// // //                             </div>


// // //                             {/* =====================
// // //                                 ACTIONS
// // //                             ===================== */}

// // //                             <div className="user-actions">

// // //                                 {/* EDIT */}

// // //                                 <button
// // //                                     type="button"
// // //                                     className="user-edit-btn"
// // //                                     title="Edit user"
// // //                                     disabled={
// // //                                         isLoading
// // //                                     }
// // //                                     onClick={() =>
// // //                                         handleEdit(
// // //                                             user
// // //                                         )
// // //                                     }
// // //                                 >

// // //                                     <FiEdit2 />

// // //                                     <span>
// // //                                         Edit
// // //                                     </span>

// // //                                 </button>


// // //                                 {/* BAN / UNBAN */}

// // //                                 <button
// // //                                     type="button"
// // //                                     className={
// // //                                         isBanned
// // //                                             ? "user-unban-btn"
// // //                                             : "user-ban-btn"
// // //                                     }
// // //                                     title={
// // //                                         isBanned
// // //                                             ? "Unban user"
// // //                                             : "Ban user"
// // //                                     }
// // //                                     disabled={
// // //                                         isLoading
// // //                                     }
// // //                                     onClick={() =>
// // //                                         handleToggleBan(
// // //                                             user
// // //                                         )
// // //                                     }
// // //                                 >

// // //                                     {
// // //                                         isBanned ? (
// // //                                             <FiUserCheck />
// // //                                         ) : (
// // //                                             <FiUserX />
// // //                                         )
// // //                                     }

// // //                                     <span>

// // //                                         {
// // //                                             isLoading
// // //                                                 ? "..."
// // //                                                 : isBanned
// // //                                                 ? "Unban"
// // //                                                 : "Ban"
// // //                                         }

// // //                                     </span>

// // //                                 </button>


// // //                                 {/* DELETE */}

// // //                                 <button
// // //                                     type="button"
// // //                                     className="user-delete-btn"
// // //                                     title="Delete user"
// // //                                     disabled={
// // //                                         isLoading
// // //                                     }
// // //                                     onClick={() =>
// // //                                         handleDelete(
// // //                                             user
// // //                                         )
// // //                                     }
// // //                                 >

// // //                                     <FiTrash2 />

// // //                                     <span>
// // //                                         Delete
// // //                                     </span>

// // //                                 </button>

// // //                             </div>

// // //                         </div>

// // //                     );

// // //                 }
// // //             )}


// // //             {/* =========================
// // //                 PAGINATION
// // //             ========================= */}

// // //             <div className="users-pagination">

// // //                 <p className="pagination-text">

// // //                     Showing{" "}

// // //                     {
// // //                         totalUsers === 0
// // //                             ? 0
// // //                             : (
// // //                                 (
// // //                                     currentPage -
// // //                                     1
// // //                                 ) *
// // //                                 ITEMS_PER_PAGE
// // //                             ) + 1
// // //                     }

// // //                     {" "}to{" "}

// // //                     {
// // //                         Math.min(
// // //                             currentPage *
// // //                                 ITEMS_PER_PAGE,
// // //                             totalUsers
// // //                         )
// // //                     }

// // //                     {" "}of{" "}

// // //                     {totalUsers}

// // //                     {" "}users

// // //                 </p>


// // //                 <div className="tx-pages">

// // //                     {/* PREVIOUS */}

// // //                     <button
// // //                         type="button"
// // //                         className="prev-btn"
// // //                         disabled={
// // //                             currentPage <=
// // //                             1
// // //                         }
// // //                         onClick={() =>
// // //                             setCurrentPage(
// // //                                 (prev) =>
// // //                                     Math.max(
// // //                                         prev - 1,
// // //                                         1
// // //                                     )
// // //                             )
// // //                         }
// // //                     >

// // //                         <FiChevronLeft />

// // //                     </button>


// // //                     {/* CURRENT PAGE */}

// // //                     <button
// // //                         type="button"
// // //                         className="active"
// // //                     >
// // //                         {currentPage}
// // //                     </button>


// // //                     {/* NEXT */}

// // //                     <button
// // //                         type="button"
// // //                         className="next-btn"
// // //                         disabled={
// // //                             currentPage >=
// // //                             totalPages
// // //                         }
// // //                         onClick={() =>
// // //                             setCurrentPage(
// // //                                 (prev) =>
// // //                                     Math.min(
// // //                                         prev + 1,
// // //                                         totalPages
// // //                                     )
// // //                             )
// // //                         }
// // //                     >

// // //                         <FiChevronRight />

// // //                     </button>

// // //                 </div>

// // //             </div>

// // //         </div>

// // //     );

// // // };

// // // export default UsersTable;



// // import React, {
// //     useCallback,
// //     useEffect,
// //     useState,
// // } from "react";

// // import axios from "axios";

// // import {
// //     FiEdit2,
// //     FiTrash2,
// //     FiUserX,
// //     FiUserCheck,
// //     FiChevronLeft,
// //     FiChevronRight,
// //     FiX,
// // } from "react-icons/fi";

// // const ITEMS_PER_PAGE = 10;

// // const API_URL = process.env.REACT_APP_API_URL;

// // // ========================================
// // // ADMIN HEADERS
// // // Defined outside component to avoid
// // // useCallback dependency warnings.
// // // ========================================

// // const getHeaders = () => {
// //     const token =
// //         localStorage.getItem("adminToken") ||
// //         localStorage.getItem("token");

// //     return {
// //         Authorization: `Bearer ${token}`,
// //     };
// // };

// // const UsersTable = ({
// //     search = "",
// //     status = "all",
// //     sort = "newest",
// //     onUsersChanged = () => {},
// // }) => {

// //     // ========================================
// //     // STATE
// //     // ========================================

// //     const [users, setUsers] = useState([]);

// //     const [currentPage, setCurrentPage] = useState(1);

// //     const [totalPages, setTotalPages] = useState(1);

// //     const [totalUsers, setTotalUsers] = useState(0);

// //     const [loading, setLoading] = useState(true);

// //     const [actionLoading, setActionLoading] = useState(null);

// //     // Edit modal state
// //     const [editingUser, setEditingUser] = useState(null);

// //     const [editForm, setEditForm] = useState({
// //         username: "",
// //         email: "",
// //     });

// //     const [savingEdit, setSavingEdit] = useState(false);

// //     const [errorMessage, setErrorMessage] = useState("");

// //     // ========================================
// //     // FETCH USERS
// //     // ========================================

// //     const fetchUsers = useCallback(async () => {
// //         try {
// //             setLoading(true);

// //             const response = await axios.get(
// //                 `${API_URL}/api/admin/users`,
// //                 {
// //                     params: {
// //                         search,
// //                         status,
// //                         sort,
// //                         page: currentPage,
// //                         limit: ITEMS_PER_PAGE,
// //                     },
// //                     headers: getHeaders(),
// //                 }
// //             );

// //             if (response.data.success) {
// //                 const fetchedUsers = response.data.users || [];

// //                 const pagination =
// //                     response.data.pagination || {};

// //                 setUsers(fetchedUsers);

// //                 setTotalPages(
// //                     pagination.totalPages || 1
// //                 );

// //                 setTotalUsers(
// //                     pagination.totalUsers || 0
// //                 );
// //             }

// //         } catch (error) {
// //             console.error(
// //                 "Failed to fetch users:",
// //                 error
// //             );

// //             setUsers([]);

// //             setTotalPages(1);

// //             setTotalUsers(0);

// //         } finally {
// //             setLoading(false);
// //         }
// //     }, [
// //         search,
// //         status,
// //         sort,
// //         currentPage,
// //     ]);

// //     // ========================================
// //     // RESET PAGE WHEN FILTER CHANGES
// //     // ========================================

// //     useEffect(() => {
// //         setCurrentPage(1);
// //     }, [
// //         search,
// //         status,
// //         sort,
// //     ]);

// //     // ========================================
// //     // LOAD USERS
// //     // ========================================

// //     useEffect(() => {
// //         fetchUsers();
// //     }, [fetchUsers]);

// //     // ========================================
// //     // FORMAT CURRENCY
// //     // ========================================

// //     const formatCurrency = (amount) => {
// //         return `₦${Number(
// //             amount || 0
// //         ).toLocaleString("en-NG")}`;
// //     };

// //     // ========================================
// //     // FORMAT DATE
// //     // ========================================

// //     const formatDate = (date) => {
// //         if (!date) {
// //             return "-";
// //         }

// //         const parsedDate = new Date(date);

// //         if (
// //             Number.isNaN(
// //                 parsedDate.getTime()
// //             )
// //         ) {
// //             return "-";
// //         }

// //         return parsedDate.toLocaleDateString(
// //             "en-GB",
// //             {
// //                 day: "numeric",
// //                 month: "short",
// //                 year: "numeric",
// //             }
// //         );
// //     };

// //     // ========================================
// //     // BAN / UNBAN USER
// //     // ========================================

// //     const handleToggleBan = async (user) => {
// //         const action = user.banned
// //             ? "unban"
// //             : "ban";

// //         const confirmed = window.confirm(
// //             `Are you sure you want to ${action} ${user.username}?`
// //         );

// //         if (!confirmed) {
// //             return;
// //         }

// //         try {
// //             setActionLoading(user.id);

// //             const response = await axios.patch(
// //                 `${API_URL}/api/admin/users/${user.id}/toggle-ban`,
// //                 {},
// //                 {
// //                     headers: getHeaders(),
// //                 }
// //             );

// //             if (response.data.success) {
// //                 await fetchUsers();

// //                 await onUsersChanged();
// //             }

// //         } catch (error) {
// //             console.error(
// //                 "Failed to update user status:",
// //                 error
// //             );

// //             alert(
// //                 error.response?.data?.message ||
// //                 "Failed to update user status."
// //             );

// //         } finally {
// //             setActionLoading(null);
// //         }
// //     };

// //     // ========================================
// //     // DELETE USER
// //     // ========================================

// //     const handleDelete = async (user) => {
// //         const confirmed = window.confirm(
// //             `Are you sure you want to delete ${user.username}? This action cannot be undone.`
// //         );

// //         if (!confirmed) {
// //             return;
// //         }

// //         try {
// //             setActionLoading(user.id);

// //             const response = await axios.delete(
// //                 `${API_URL}/api/admin/users/${user.id}`,
// //                 {
// //                     headers: getHeaders(),
// //                 }
// //             );

// //             if (response.data.success) {

// //                 if (
// //                     users.length === 1 &&
// //                     currentPage > 1
// //                 ) {
// //                     setCurrentPage((prev) => prev - 1);

// //                 } else {
// //                     await fetchUsers();
// //                 }

// //                 await onUsersChanged();
// //             }

// //         } catch (error) {
// //             console.error(
// //                 "Failed to delete user:",
// //                 error
// //             );

// //             alert(
// //                 error.response?.data?.message ||
// //                 "Failed to delete user."
// //             );

// //         } finally {
// //             setActionLoading(null);
// //         }
// //     };

// //     // ========================================
// //     // OPEN EDIT MODAL
// //     // ========================================

// //     const handleEdit = (user) => {
// //         setEditingUser(user);

// //         setEditForm({
// //             username: user.username || "",
// //             email: user.email || "",
// //         });

// //         setErrorMessage("");
// //     };

// //     // ========================================
// //     // CLOSE EDIT MODAL
// //     // ========================================

// //     const closeEditModal = () => {
// //         if (savingEdit) {
// //             return;
// //         }

// //         setEditingUser(null);

// //         setEditForm({
// //             username: "",
// //             email: "",
// //         });

// //         setErrorMessage("");
// //     };

// //     // ========================================
// //     // HANDLE EDIT INPUTS
// //     // ========================================

// //     const handleEditChange = (e) => {
// //         const { name, value } = e.target;

// //         setEditForm((prev) => ({
// //             ...prev,
// //             [name]: value,
// //         }));
// //     };

// //     // ========================================
// //     // SAVE EDITED USER
// //     // ========================================

// //     const handleSaveEdit = async (e) => {
// //         e.preventDefault();

// //         if (!editingUser) {
// //             return;
// //         }

// //         const username = editForm.username.trim();

// //         const email = editForm.email
// //             .trim()
// //             .toLowerCase();

// //         if (!username || !email) {
// //             setErrorMessage(
// //                 "Username and email are required."
// //             );

// //             return;
// //         }

// //         try {
// //             setSavingEdit(true);

// //             setErrorMessage("");

// //             const response = await axios.put(
// //                 `${API_URL}/api/admin/users/${editingUser.id}`,
// //                 {
// //                     username,
// //                     email,
// //                 },
// //                 {
// //                     headers: getHeaders(),
// //                 }
// //             );

// //             if (response.data.success) {
// //                 setEditingUser(null);

// //                 setEditForm({
// //                     username: "",
// //                     email: "",
// //                 });

// //                 await fetchUsers();

// //                 await onUsersChanged();

// //                 alert(
// //                     "User details updated successfully."
// //                 );
// //             }

// //         } catch (error) {
// //             console.error(
// //                 "Failed to update user:",
// //                 error
// //             );

// //             setErrorMessage(
// //                 error.response?.data?.message ||
// //                 "Failed to update user details."
// //             );

// //         } finally {
// //             setSavingEdit(false);
// //         }
// //     };

// //     // ========================================
// //     // EDIT MODAL
// //     // Defined before conditional returns.
// //     // ========================================

// //     const renderEditModal = () => (
// //         <div
// //             className="user-modal-overlay"
// //             onMouseDown={(e) => {
// //                 if (e.target === e.currentTarget) {
// //                     closeEditModal();
// //                 }
// //             }}
// //         >
// //             <div className="user-edit-modal">

// //                 <div className="user-modal-header">
// //                     <div>
// //                         <h3>Edit User</h3>

// //                         <p>
// //                             Update this user's account details.
// //                         </p>
// //                     </div>

// //                     <button
// //                         type="button"
// //                         className="user-modal-close"
// //                         onClick={closeEditModal}
// //                         disabled={savingEdit}
// //                         aria-label="Close edit modal"
// //                     >
// //                         <FiX />
// //                     </button>
// //                 </div>

// //                 <form onSubmit={handleSaveEdit}>

// //                     <div className="user-edit-field">
// //                         <label htmlFor="edit-username">
// //                             Username
// //                         </label>

// //                         <input
// //                             id="edit-username"
// //                             type="text"
// //                             name="username"
// //                             value={editForm.username}
// //                             onChange={handleEditChange}
// //                             placeholder="Enter username"
// //                             required
// //                         />
// //                     </div>

// //                     <div className="user-edit-field">
// //                         <label htmlFor="edit-email">
// //                             Email Address
// //                         </label>

// //                         <input
// //                             id="edit-email"
// //                             type="email"
// //                             name="email"
// //                             value={editForm.email}
// //                             onChange={handleEditChange}
// //                             placeholder="Enter email address"
// //                             required
// //                         />
// //                     </div>

// //                     {errorMessage && (
// //                         <p className="user-edit-error">
// //                             {errorMessage}
// //                         </p>
// //                     )}

// //                     <div className="user-modal-actions">

// //                         <button
// //                             type="button"
// //                             className="user-cancel-btn"
// //                             onClick={closeEditModal}
// //                             disabled={savingEdit}
// //                         >
// //                             Cancel
// //                         </button>

// //                         <button
// //                             type="submit"
// //                             className="user-save-btn"
// //                             disabled={savingEdit}
// //                         >
// //                             {savingEdit
// //                                 ? "Saving..."
// //                                 : "Save Changes"}
// //                         </button>

// //                     </div>
// //                 </form>
// //             </div>
// //         </div>
// //     );

// //     // ========================================
// //     // LOADING STATE
// //     // ========================================

// //     if (loading) {
// //         return (
// //             <div className="tx-table">

// //                 <div className="tx-table-head users-head">
// //                     <span>User</span>
// //                     <span>Balance</span>
// //                     <span>Total Deposit</span>
// //                     <span>Status</span>
// //                     <span>Joined</span>
// //                     <span>Actions</span>
// //                 </div>

// //                 {Array.from({ length: 5 }).map(
// //                     (_, index) => (
// //                         <div
// //                             className="tx-row users-row users-skeleton"
// //                             key={index}
// //                         >
// //                             <div className="tx-info">
// //                                 <div className="user-details">
// //                                     <div className="users-skeleton-item users-skeleton-title" />

// //                                     <div className="users-skeleton-item users-skeleton-text" />
// //                                 </div>
// //                             </div>

// //                             <div className="user-balance">
// //                                 <div className="users-skeleton-item users-skeleton-balance" />
// //                             </div>

// //                             <div className="user-deposit">
// //                                 <div className="users-skeleton-item users-skeleton-deposit" />
// //                             </div>

// //                             <div className="tx-status-wrapper">
// //                                 <div className="users-skeleton-item users-skeleton-status" />
// //                             </div>

// //                             <div className="tx-date">
// //                                 <div className="users-skeleton-item users-skeleton-date" />
// //                             </div>

// //                             <div className="user-actions">
// //                                 <div className="users-skeleton-item users-skeleton-action" />

// //                                 <div className="users-skeleton-item users-skeleton-action" />

// //                                 <div className="users-skeleton-item users-skeleton-action" />
// //                             </div>
// //                         </div>
// //                     )
// //                 )}

// //                 {editingUser && renderEditModal()}

// //             </div>
// //         );
// //     }

// //     // ========================================
// //     // EMPTY STATE
// //     // ========================================

// //     if (!users.length) {
// //         return (
// //             <div className="tx-table">

// //                 <div className="users-empty">
// //                     <p>No users found.</p>
// //                 </div>

// //                 <div className="users-pagination">
// //                     <p className="pagination-text">
// //                         Showing 0 of 0 users
// //                     </p>
// //                 </div>

// //                 {editingUser && renderEditModal()}

// //             </div>
// //         );
// //     }

// //     // ========================================
// //     // MAIN TABLE
// //     // ========================================

// //     return (
// //         <>
// //             <div className="tx-table">

// //                 {/* TABLE HEADER */}

// //                 <div className="tx-table-head users-head">

// //                     <span>User</span>

// //                     <span>Balance</span>

// //                     <span>Total Deposit</span>

// //                     <span>Status</span>

// //                     <span>Joined</span>

// //                     <span>Actions</span>

// //                 </div>

// //                 {/* USERS */}

// //                 {users.map((user) => {

// //                     const isBanned =
// //                         user.banned === true;

// //                     const isLoading =
// //                         actionLoading === user.id;

// //                     return (
// //                         <div
// //                             className="tx-row users-row"
// //                             key={user.id}
// //                         >

// //                             {/* USER */}

// //                             <div className="tx-info">
// //                                 <div className="user-details">

// //                                     <h4>
// //                                         {user.username || "Unknown User"}
// //                                     </h4>

// //                                     <p className="user-email">
// //                                         {user.email || "-"}
// //                                     </p>

// //                                 </div>
// //                             </div>

// //                             {/* BALANCE */}

// //                             <div className="user-balance">
// //                                 {formatCurrency(user.balance)}
// //                             </div>

// //                             {/* TOTAL DEPOSIT */}

// //                             <div className="user-deposit">
// //                                 {formatCurrency(user.totalDeposit)}
// //                             </div>

// //                             {/* STATUS */}

// //                             <div className="tx-status-wrapper">

// //                                 <span
// //                                     className={`tx-status ${
// //                                         isBanned
// //                                             ? "banned"
// //                                             : "active"
// //                                     }`}
// //                                 >
// //                                     {isBanned
// //                                         ? "Banned"
// //                                         : "Active"}
// //                                 </span>

// //                             </div>

// //                             {/* JOINED */}

// //                             <div className="tx-date">
// //                                 <span>
// //                                     {formatDate(user.joined)}
// //                                 </span>
// //                             </div>

// //                             {/* ACTIONS */}

// //                             <div className="user-actions">

// //                                 {/* EDIT */}

// //                                 <button
// //                                     type="button"
// //                                     className="user-edit-btn"
// //                                     title="Edit user"
// //                                     disabled={isLoading}
// //                                     onClick={() => handleEdit(user)}
// //                                 >
// //                                     <FiEdit2 />

// //                                     <span>Edit</span>
// //                                 </button>

// //                                 {/* BAN / UNBAN */}

// //                                 <button
// //                                     type="button"
// //                                     className={
// //                                         isBanned
// //                                             ? "user-unban-btn"
// //                                             : "user-ban-btn"
// //                                     }
// //                                     title={
// //                                         isBanned
// //                                             ? "Unban user"
// //                                             : "Ban user"
// //                                     }
// //                                     disabled={isLoading}
// //                                     onClick={() => handleToggleBan(user)}
// //                                 >

// //                                     {isBanned ? (
// //                                         <FiUserCheck />
// //                                     ) : (
// //                                         <FiUserX />
// //                                     )}

// //                                     <span>
// //                                         {isLoading
// //                                             ? "..."
// //                                             : isBanned
// //                                             ? "Unban"
// //                                             : "Ban"}
// //                                     </span>

// //                                 </button>

// //                                 {/* DELETE */}

// //                                 <button
// //                                     type="button"
// //                                     className="user-delete-btn"
// //                                     title="Delete user"
// //                                     disabled={isLoading}
// //                                     onClick={() => handleDelete(user)}
// //                                 >
// //                                     <FiTrash2 />

// //                                     <span>Delete</span>
// //                                 </button>

// //                             </div>

// //                         </div>
// //                     );
// //                 })}

// //                 {/* PAGINATION */}

// //                 <div className="users-pagination">

// //                     <p className="pagination-text">

// //                         Showing{" "}

// //                         {(currentPage - 1) * ITEMS_PER_PAGE + 1}

// //                         {" "}to{" "}

// //                         {Math.min(
// //                             currentPage * ITEMS_PER_PAGE,
// //                             totalUsers
// //                         )}

// //                         {" "}of{" "}

// //                         {totalUsers}

// //                         {" "}users

// //                     </p>

// //                     <div className="tx-pages">

// //                         <button
// //                             type="button"
// //                             className="prev-btn"
// //                             disabled={currentPage <= 1}
// //                             onClick={() =>
// //                                 setCurrentPage((prev) =>
// //                                     Math.max(prev - 1, 1)
// //                                 )
// //                             }
// //                         >
// //                             <FiChevronLeft />
// //                         </button>

// //                         <button
// //                             type="button"
// //                             className="active"
// //                         >
// //                             {currentPage}
// //                         </button>

// //                         <button
// //                             type="button"
// //                             className="next-btn"
// //                             disabled={currentPage >= totalPages}
// //                             onClick={() =>
// //                                 setCurrentPage((prev) =>
// //                                     Math.min(
// //                                         prev + 1,
// //                                         totalPages
// //                                     )
// //                                 )
// //                             }
// //                         >
// //                             <FiChevronRight />
// //                         </button>

// //                     </div>
// //                 </div>

// //             </div>

// //             {/* EDIT MODAL */}

// //             {editingUser && renderEditModal()}

// //         </>
// //     );
// // };

// // export default UsersTable;

// const { username, email, balance } = req.body;

// const user = await User.findOne({
//     _id: req.params.userId,
//     role: "user",
// });

// if (!user) {
//     return res.status(404).json({
//         success: false,
//         message: "User not found",
//     });
// }

// if (
//     typeof username !== "string" ||
//     !username.trim() ||
//     typeof email !== "string" ||
//     !email.trim()
// ) {
//     return res.status(400).json({
//         success: false,
//         message: "Username and email are required",
//     });
// }

// const parsedBalance = Number(balance);

// if (
//     balance !== undefined &&
//     (!Number.isFinite(parsedBalance) || parsedBalance < 0)
// ) {
//     return res.status(400).json({
//         success: false,
//         message: "Invalid wallet balance",
//     });
// }

// // Check duplicate email
// const existingEmail = await User.findOne({
//     email: email.trim().toLowerCase(),
//     _id: { $ne: user._id },
// });

// if (existingEmail) {
//     return res.status(400).json({
//         success: false,
//         message: "Email address is already in use",
//     });
// }

// user.username = username.trim();
// user.email = email.trim().toLowerCase();

// if (balance !== undefined) {
//     user.wallet = parsedBalance;
// }

// await user.save();

// return res.status(200).json({
//     success: true,
//     message: "User updated successfully",
//     user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//         balance: user.wallet,
//     },
// });


import React, {
    useCallback,
    useEffect,
    useState,
} from "react";

import axios from "axios";

import {
    FiEdit2,
    FiTrash2,
    FiUserX,
    FiUserCheck,
    FiChevronLeft,
    FiChevronRight,
    FiX,
    FiDollarSign,
} from "react-icons/fi";

const ITEMS_PER_PAGE = 10;

const API_URL = process.env.REACT_APP_API_URL;

// ========================================
// ADMIN HEADERS
// ========================================

const getHeaders = () => {
    const token =
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
    };
};

const UsersTable = ({
    search = "",
    status = "all",
    sort = "newest",
    onUsersChanged = () => {},
}) => {

    // ========================================
    // STATE
    // ========================================

    const [users, setUsers] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [totalUsers, setTotalUsers] = useState(0);

    const [loading, setLoading] = useState(true);

    const [actionLoading, setActionLoading] = useState(null);

    // Edit modal
    const [editingUser, setEditingUser] = useState(null);

    const [editForm, setEditForm] = useState({
        username: "",
        email: "",
        balance: 0,
    });

    const [savingEdit, setSavingEdit] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");

    // ========================================
    // FETCH USERS
    // ========================================

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                `${API_URL}/api/admin/users`,
                {
                    params: {
                        search,
                        status,
                        sort,
                        page: currentPage,
                        limit: ITEMS_PER_PAGE,
                    },
                    headers: getHeaders(),
                }
            );

            if (response.data.success) {
                const fetchedUsers =
                    response.data.users || [];

                const pagination =
                    response.data.pagination || {};

                setUsers(fetchedUsers);

                setTotalPages(
                    pagination.totalPages || 1
                );

                setTotalUsers(
                    pagination.totalUsers || 0
                );
            }

        } catch (error) {
            console.error(
                "Failed to fetch users:",
                error
            );

            setUsers([]);

            setTotalPages(1);

            setTotalUsers(0);

        } finally {
            setLoading(false);
        }
    }, [
        search,
        status,
        sort,
        currentPage,
    ]);

    // ========================================
    // RESET PAGE WHEN FILTER CHANGES
    // ========================================

    useEffect(() => {
        setCurrentPage(1);
    }, [
        search,
        status,
        sort,
    ]);

    // ========================================
    // LOAD USERS
    // ========================================

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // ========================================
    // FORMAT CURRENCY
    // ========================================

    const formatCurrency = (amount) => {
        return `₦${Number(
            amount || 0
        ).toLocaleString("en-NG")}`;
    };

    // ========================================
    // FORMAT DATE
    // ========================================

    const formatDate = (date) => {
        if (!date) return "-";

        const parsedDate = new Date(date);

        if (
            Number.isNaN(
                parsedDate.getTime()
            )
        ) {
            return "-";
        }

        return parsedDate.toLocaleDateString(
            "en-GB",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
            }
        );
    };

    // ========================================
    // BAN / UNBAN USER
    // ========================================

    const handleToggleBan = async (user) => {
        const action = user.banned
            ? "unban"
            : "ban";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} ${user.username}?`
        );

        if (!confirmed) return;

        try {
            setActionLoading(user.id);

            const response = await axios.patch(
                `${API_URL}/api/admin/users/${user.id}/toggle-ban`,
                {},
                {
                    headers: getHeaders(),
                }
            );

            if (response.data.success) {
                await fetchUsers();

                await onUsersChanged();
            }

        } catch (error) {
            console.error(
                "Failed to update user status:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to update user status."
            );

        } finally {
            setActionLoading(null);
        }
    };

    // ========================================
    // DELETE USER
    // ========================================

    const handleDelete = async (user) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${user.username}? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setActionLoading(user.id);

            const response = await axios.delete(
                `${API_URL}/api/admin/users/${user.id}`,
                {
                    headers: getHeaders(),
                }
            );

            if (response.data.success) {
                if (
                    users.length === 1 &&
                    currentPage > 1
                ) {
                    setCurrentPage((prev) => prev - 1);
                } else {
                    await fetchUsers();
                }

                await onUsersChanged();
            }

        } catch (error) {
            console.error(
                "Failed to delete user:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to delete user."
            );

        } finally {
            setActionLoading(null);
        }
    };

    // ========================================
    // OPEN EDIT MODAL
    // ========================================

    const handleEdit = (user) => {
        setEditingUser(user);

        setEditForm({
            username: user.username || "",
            email: user.email || "",
            balance: Number(user.balance || 0),
        });

        setErrorMessage("");
    };

    // ========================================
    // CLOSE EDIT MODAL
    // ========================================

    const closeEditModal = () => {
        if (savingEdit) return;

        setEditingUser(null);

        setEditForm({
            username: "",
            email: "",
            balance: 0,
        });

        setErrorMessage("");
    };

    // ========================================
    // HANDLE FORM INPUTS
    // ========================================

    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // ========================================
    // SAVE EDITED USER
    // ========================================

    const handleSaveEdit = async (e) => {
        e.preventDefault();

        if (!editingUser) return;

        const username = editForm.username.trim();

        const email = editForm.email
            .trim()
            .toLowerCase();

        const balance = Number(editForm.balance);

        if (!username || !email) {
            setErrorMessage(
                "Username and email are required."
            );

            return;
        }

        if (
            editForm.balance === "" ||
            !Number.isFinite(balance) ||
            balance < 0
        ) {
            setErrorMessage(
                "Please enter a valid wallet balance."
            );

            return;
        }

        try {
            setSavingEdit(true);

            setErrorMessage("");

            const response = await axios.put(
                `${API_URL}/api/admin/users/${editingUser.id}`,
                {
                    username,
                    email,
                    balance,
                },
                {
                    headers: getHeaders(),
                }
            );

            if (response.data.success) {
                setEditingUser(null);

                setEditForm({
                    username: "",
                    email: "",
                    balance: 0,
                });

                await fetchUsers();

                await onUsersChanged();

                alert(
                    "User details and balance updated successfully."
                );
            }

        } catch (error) {
            console.error(
                "Failed to update user:",
                error
            );

            setErrorMessage(
                error.response?.data?.message ||
                "Failed to update user details."
            );

        } finally {
            setSavingEdit(false);
        }
    };

    // ========================================
    // EDIT MODAL
    // ========================================

    const renderEditModal = () => (
        <div
            className="user-modal-overlay"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    closeEditModal();
                }
            }}
        >
            <div className="user-edit-modal">

                {/* HEADER */}

                <div className="user-modal-header">
                    <div>
                        <h3>Edit User</h3>

                        <p>
                            Update account information and wallet balance.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="user-modal-close"
                        onClick={closeEditModal}
                        disabled={savingEdit}
                        aria-label="Close edit modal"
                    >
                        <FiX />
                    </button>
                </div>

                {/* FORM */}

                <form onSubmit={handleSaveEdit}>

                    {/* USERNAME */}

                    <div className="user-edit-field">
                        <label htmlFor="edit-username">
                            Username
                        </label>

                        <input
                            id="edit-username"
                            type="text"
                            name="username"
                            value={editForm.username}
                            onChange={handleEditChange}
                            placeholder="Enter username"
                            required
                        />
                    </div>

                    {/* EMAIL */}

                    <div className="user-edit-field">
                        <label htmlFor="edit-email">
                            Email Address
                        </label>

                        <input
                            id="edit-email"
                            type="email"
                            name="email"
                            value={editForm.email}
                            onChange={handleEditChange}
                            placeholder="Enter email address"
                            required
                        />
                    </div>

                    {/* BALANCE */}

                    <div className="user-edit-field">
                        <label htmlFor="edit-balance">
                            Wallet Balance (₦)
                        </label>

                        <div className="user-balance-input">
                            <span>
                                <FiDollarSign />
                            </span>

                            <input
                                id="edit-balance"
                                type="number"
                                name="balance"
                                min="0"
                                step="0.01"
                                value={editForm.balance}
                                onChange={handleEditChange}
                                placeholder="Enter wallet balance"
                                required
                            />
                        </div>

                        <small>
                            Current wallet balance:{" "}
                            {formatCurrency(
                                editingUser?.balance
                            )}
                        </small>
                    </div>

                    {/* ERROR */}

                    {errorMessage && (
                        <p className="user-edit-error">
                            {errorMessage}
                        </p>
                    )}

                    {/* BUTTONS */}

                    <div className="user-modal-actions">

                        <button
                            type="button"
                            className="user-cancel-btn"
                            onClick={closeEditModal}
                            disabled={savingEdit}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="user-save-btn"
                            disabled={savingEdit}
                        >
                            {savingEdit
                                ? "Saving..."
                                : "Save Changes"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );

    // ========================================
    // LOADING STATE
    // ========================================

    if (loading) {
        return (
            <div className="tx-table">

                <div className="tx-table-head users-head">
                    <span>User</span>
                    <span>Balance</span>
                    <span>Total Deposit</span>
                    <span>Status</span>
                    <span>Joined</span>
                    <span>Actions</span>
                </div>

                {Array.from({ length: 5 }).map(
                    (_, index) => (
                        <div
                            className="tx-row users-row users-skeleton"
                            key={index}
                        >
                            <div className="tx-info">
                                <div className="user-details">
                                    <div className="users-skeleton-item users-skeleton-title" />

                                    <div className="users-skeleton-item users-skeleton-text" />
                                </div>
                            </div>

                            <div className="user-balance">
                                <div className="users-skeleton-item users-skeleton-balance" />
                            </div>

                            <div className="user-deposit">
                                <div className="users-skeleton-item users-skeleton-deposit" />
                            </div>

                            <div className="tx-status-wrapper">
                                <div className="users-skeleton-item users-skeleton-status" />
                            </div>

                            <div className="tx-date">
                                <div className="users-skeleton-item users-skeleton-date" />
                            </div>

                            <div className="user-actions">
                                <div className="users-skeleton-item users-skeleton-action" />
                                <div className="users-skeleton-item users-skeleton-action" />
                                <div className="users-skeleton-item users-skeleton-action" />
                            </div>
                        </div>
                    )
                )}

                {editingUser && renderEditModal()}

            </div>
        );
    }

    // ========================================
    // EMPTY STATE
    // ========================================

    if (!users.length) {
        return (
            <div className="tx-table">

                <div className="users-empty">
                    <p>No users found.</p>
                </div>

                <div className="users-pagination">
                    <p className="pagination-text">
                        Showing 0 of 0 users
                    </p>
                </div>

                {editingUser && renderEditModal()}

            </div>
        );
    }

    // ========================================
    // MAIN TABLE
    // ========================================

    return (
        <>
            <div className="tx-table">

                {/* TABLE HEADER */}

                <div className="tx-table-head users-head">
                    <span>User</span>
                    <span>Balance</span>
                    <span>Total Deposit</span>
                    <span>Status</span>
                    <span>Joined</span>
                    <span>Actions</span>
                </div>

                {/* USERS */}

                {users.map((user) => {

                    const isBanned =
                        user.banned === true;

                    const isLoading =
                        actionLoading === user.id;

                    return (
                        <div
                            className="tx-row users-row"
                            key={user.id}
                        >

                            {/* USER */}

                            <div className="tx-info">
                                <div className="user-details">
                                    <h4>
                                        {user.username || "Unknown User"}
                                    </h4>

                                    <p className="user-email">
                                        {user.email || "-"}
                                    </p>
                                </div>
                            </div>

                            {/* BALANCE */}

                            <div className="user-balance">
                                {formatCurrency(user.balance)}
                            </div>

                            {/* TOTAL DEPOSIT */}

                            <div className="user-deposit">
                                {formatCurrency(user.totalDeposit)}
                            </div>

                            {/* STATUS */}

                            <div className="tx-status-wrapper">
                                <span
                                    className={`tx-status ${
                                        isBanned
                                            ? "banned"
                                            : "active"
                                    }`}
                                >
                                    {isBanned
                                        ? "Banned"
                                        : "Active"}
                                </span>
                            </div>

                            {/* JOINED */}

                            <div className="tx-date">
                                <span>
                                    {formatDate(user.joined)}
                                </span>
                            </div>

                            {/* ACTIONS */}

                            <div className="user-actions">

                                <button
                                    type="button"
                                    className="user-edit-btn"
                                    title="Edit user"
                                    disabled={isLoading}
                                    onClick={() => handleEdit(user)}
                                >
                                    <FiEdit2 />
                                    <span>Edit</span>
                                </button>

                                <button
                                    type="button"
                                    className={
                                        isBanned
                                            ? "user-unban-btn"
                                            : "user-ban-btn"
                                    }
                                    title={
                                        isBanned
                                            ? "Unban user"
                                            : "Ban user"
                                    }
                                    disabled={isLoading}
                                    onClick={() => handleToggleBan(user)}
                                >
                                    {isBanned ? (
                                        <FiUserCheck />
                                    ) : (
                                        <FiUserX />
                                    )}

                                    <span>
                                        {isLoading
                                            ? "..."
                                            : isBanned
                                            ? "Unban"
                                            : "Ban"}
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className="user-delete-btn"
                                    title="Delete user"
                                    disabled={isLoading}
                                    onClick={() => handleDelete(user)}
                                >
                                    <FiTrash2 />
                                    <span>Delete</span>
                                </button>

                            </div>

                        </div>
                    );
                })}

                {/* PAGINATION */}

                <div className="users-pagination">

                    <p className="pagination-text">
                        Showing{" "}
                        {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                        {" "}to{" "}
                        {Math.min(
                            currentPage * ITEMS_PER_PAGE,
                            totalUsers
                        )}
                        {" "}of{" "}
                        {totalUsers}
                        {" "}users
                    </p>

                    <div className="tx-pages">

                        <button
                            type="button"
                            className="prev-btn"
                            disabled={currentPage <= 1}
                            onClick={() =>
                                setCurrentPage((prev) =>
                                    Math.max(prev - 1, 1)
                                )
                            }
                        >
                            <FiChevronLeft />
                        </button>

                        <button
                            type="button"
                            className="active"
                        >
                            {currentPage}
                        </button>

                        <button
                            type="button"
                            className="next-btn"
                            disabled={currentPage >= totalPages}
                            onClick={() =>
                                setCurrentPage((prev) =>
                                    Math.min(
                                        prev + 1,
                                        totalPages
                                    )
                                )
                            }
                        >
                            <FiChevronRight />
                        </button>

                    </div>
                </div>

            </div>

            {editingUser && renderEditModal()}

        </>
    );
};

export default UsersTable;
