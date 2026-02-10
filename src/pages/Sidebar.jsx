// // import React, { useState } from "react";
// // import { Link } from "react-router-dom";
// // import {
// //   Crown,
// //   Phone,
// //   ClipboardList,
// //   Globe,
// //   Wallet,
// //   History,
// //   Package,
// //   ArrowLeftRight,
// //   NotebookText,
// //   CreditCard,
// //   Newspaper,
// //   MessageCircleQuestion,
// //   BookOpen,
// //   Users,
// //   BookA,
// //   Box,
// //   Info,
// //   LogOut,
// //   Menu,
// //   X,
// // } from "lucide-react";

// // const navItems = [
// //   { name: "VIP - VVIP Services", icon: Crown, link: "/vip" },
// //   { name: "Call To Lawyer", icon: Phone, link: "/calltolawyer" },
// //   { name: "Register Case", icon: ClipboardList, link: "/caseregister" },
// //   { name: "NRI Services", icon: Globe, link: "/nri" },
// //   { name: "My Wallet", icon: Wallet, link: "/wallet" },
// //   { name: "Case History", icon: History, link: "/casehistory" },
// //   { name: "My Orders", icon: Package, link: "/orders" },
// //   { name: "Transactions", icon: ArrowLeftRight, link: "/transactions" },
// //   { name: "Call Logs", icon: NotebookText, link: "/call-logs" },
// //   { name: "Payments", icon: CreditCard, link: "/payments" },
// //   { name: "News - Events", icon: Newspaper, link: "/news" },
// //   { name: "FAQs", icon: MessageCircleQuestion, link: "/faqs" },
// //   { name: "Legal Blogs", icon: BookOpen, link: "/blogs" },
// //   { name: "Our Social Presence", icon: Users, link: "/social" },
// //   { name: "Dictionary", icon: BookA, link: "/dictionary" },
// //   { name: "Products", icon: Box, link: "/products" },
// //   { name: "About Us", icon: Info, link: "/about" },
// // ];

// // const NavItem = ({ name, Icon, link, isLogout = false }) => (
// //   <Link
// //     to={link}
// //     className={`
// //       flex items-center p-3 mx-3 rounded-lg transition-colors duration-200
// //       hover:bg-white/10 text-white font-medium
// //       ${isLogout ? "text-red-300 hover:text-red-500 hover:bg-red-900/50" : ""}
// //       group
// //     `}
// //   >
// //     <Icon
// //       className={`w-5 h-5 mr-3 ${
// //         isLogout ? "text-red-300 group-hover:text-red-500" : "text-white"
// //       }`}
// //     />
// //     <span className="text-sm">{name}</span>
// //   </Link>
// // );

// // const Sidebar = () => {
// //   const [isOpen, setIsOpen] = useState(false);

// //   return (
// //     <div className="min-h-screen bg-[#174C98] flex font-inter">
    
// //       <header className="md:hidden w-full bg-blue-900 p-4 flex justify-between items-center fixed top-0 left-0 z-40">
// //         <h1 className="text-xl font-bold text-white">MKR LEGAL</h1>
// //         <button
// //           onClick={() => setIsOpen(!isOpen)}
// //           className="text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
// //         >
// //           {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
// //         </button>
// //       </header>

// //       {isOpen && (
// //         <div
// //           className="fixed inset-0 bg-black/50 z-30 md:hidden"
// //           onClick={() => setIsOpen(false)}
// //         ></div>
// //       )}

// //       <aside
// //         className={`
// //           bg-[#174C98] shadow-2xl
// //           fixed top-0 left-0 h-screen w-64 z-40
// //           transform transition-transform duration-300 ease-in-out
// //           md:translate-x-0 md:static md:flex-shrink-0
// //           ${isOpen ? "translate-x-0" : "-translate-x-full"}
// //         `}
// //       >
// //         <div className="flex flex-col h-full">
          





// // <div className="flex-1 overflow-y-auto no-scrollbar">
// //   <nav className="py-4 space-y-1">
// //     {navItems.map((item) => (
// //       <NavItem
// //         key={item.name}
// //         name={item.name}
// //         Icon={item.icon}
// //         link={item.link}
// //       />
// //     ))}
// //   </nav>
// // </div>

     
// //         </div>
        
// //       </aside>
// //     </div>
// //   );
// // };

// // export default Sidebar;


// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Crown,
//   Phone,
//   ClipboardList,
//   Globe,
//   Wallet,
//   History,
//   Package,
//   ArrowLeftRight,
//   NotebookText,
//   CreditCard,
//   Newspaper,
//   MessageCircleQuestion,
//   BookOpen,
//   Users,
//   BookA,
//   Box,
//   Info,
//   LogOut,
//   X,
// } from "lucide-react";

// const navItems = [
//   { name: "VIP - VVIP Services", icon: Crown, link: "/vip" },
//   { name: "Call To Lawyer", icon: Phone, link: "/calltolawyer" },
//   { name: "Register Case", icon: ClipboardList, link: "/caseregister" },
//   { name: "NRI Services", icon: Globe, link: "/nri" },
//   { name: "My Wallet", icon: Wallet, link: "/wallet" },
//   { name: "Case History", icon: History, link: "/casehistory" },
//   { name: "My Orders", icon: Package, link: "/orders" },
//   { name: "Transactions", icon: ArrowLeftRight, link: "/transactions" },
//   { name: "Call Logs", icon: NotebookText, link: "/call-logs" },
//   { name: "Payments", icon: CreditCard, link: "/payments" },
//   { name: "News - Events", icon: Newspaper, link: "/news" },
//   { name: "FAQs", icon: MessageCircleQuestion, link: "/faqs" },
//   { name: "Legal Blogs", icon: BookOpen, link: "/blogs" },
//   { name: "Our Social Presence", icon: Users, link: "/social" },
//   { name: "Dictionary", icon: BookA, link: "/dictionary" },
//   { name: "Products", icon: Box, link: "/products" },
//   { name: "About Us", icon: Info, link: "/about" },
// ];

// const NavItem = ({ name, Icon, link }) => (
//   <Link
//     to={link}
//     className="flex items-center p-3 mx-3 rounded-lg text-white hover:bg-white/10 transition-colors"
//   >
//     <Icon className="w-5 h-5 mr-3" />
//     <span className="text-sm">{name}</span>
//   </Link>
// );

// const Sidebar = ({ isOpen, onClose }) => {
//   return (
//     <>
//       {/* Overlay (mobile only) */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 md:hidden"
//           onClick={onClose}
//         ></div>
//       )}

//       {/* Sidebar panel */}
//       <aside
//         className={`bg-[#174C98] fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static
//         ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <div className="flex flex-col h-full">
//           {/* Close button (mobile only) */}
//           <div className="md:hidden flex justify-end p-4">
//             <button onClick={onClose} className="text-white">
//               <X size={24} />
//             </button>
//           </div>

//           <div className="flex-1 overflow-y-auto no-scrollbar">
//             <nav className="py-4 space-y-1">
//               {navItems.map((item) => (
//                 <NavItem
//                   key={item.name}
//                   name={item.name}
//                   Icon={item.icon}
//                   link={item.link}
//                 />
//               ))}
//             </nav>
//           </div>
//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;


import React from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  Phone,
  ClipboardList,
  Globe,
  Wallet,
  History,
  Package,
  ArrowLeftRight,
  NotebookText,
  CreditCard,
  Newspaper,
  MessageCircleQuestion,
  BookOpen,
  Users,
  BookA,
  Box,
  Info,
  X,
} from "lucide-react";

const navItems = [
  { name: "VIP - VVIP Services", icon: Crown, link: "/vip" },
  { name: "Call To Lawyer", icon: Phone, link: "/calltolawyer" },
  { name: "Register Case", icon: ClipboardList, link: "/caseregister" },
  { name: "NRI Services", icon: Globe, link: "/nri" },
  { name: "My Wallet", icon: Wallet, link: "/wallet" },
  { name: "Case History", icon: History, link: "/casehistory" },
  { name: "My Orders", icon: Package, link: "/orders" },
  { name: "Transactions", icon: ArrowLeftRight, link: "/transactions" },
  { name: "Call Logs", icon: NotebookText, link: "/call-logs" },
  { name: "Payments", icon: CreditCard, link: "/payments" },
  { name: "News - Events", icon: Newspaper, link: "/news" },
  { name: "FAQs", icon: MessageCircleQuestion, link: "/faqs" },
  { name: "Legal Blogs", icon: BookOpen, link: "/blogs" },
  { name: "Our Social Presence", icon: Users, link: "/social" },
  { name: "Dictionary", icon: BookA, link: "/dictionary" },
  { name: "Products", icon: Box, link: "/products" },
  { name: "About Us", icon: Info, link: "/about" }, // ✅ this is fine
];

const NavItem = ({ name, Icon, link }) => (
  <Link
    to={link}
    className="flex items-center p-3 mx-3 rounded-lg text-white hover:bg-white/10 transition-colors"
  >
    <Icon className="w-5 h-5 mr-3" />
    <span className="text-sm">{name}</span>
  </Link>
);

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay (mobile only) */}
      {isOpen && (
        <div
          // className="fixed inset-0 bg-black/50 z-40 md:hidden"
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar panel */}
      <aside
        // className={`bg-[#174C98] fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static
        className={`bg-[#174C98] fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`} style={{ top: "40px"}}
      >
        <div className="flex flex-col h-full">
          {/* Close button (mobile only) */}
          {/* <div className="md:hidden flex justify-end p-4">
            <button onClick={onClose} className="text-white">
              <X size={24} />
            </button>
          </div> */}

          {/* Nav scroll area */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-8">
            <nav className="py-4 space-y-1">
              {navItems.map((item) => (
                <NavItem
                  key={item.name}
                  name={item.name}
                  Icon={item.icon}
                  link={item.link}
                />
              ))}
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
