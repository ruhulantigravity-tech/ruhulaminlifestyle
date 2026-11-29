// @ts-nocheck
import * as _ from 'react';
import * as B from 'react/jsx-runtime';
import {
  BrowserRouter as Sn,
  Routes as Rt,
  Route as It,
  Navigate as Ft,
  useLocation as ut,
} from 'react-router-dom';
import { tr, er } from './context/PortfolioContext';

import { Za, $a, eo, to, no } from './components/PortfolioUI';
import { io, ao, oo, so, co, lo, uo, po, mo, ho, _o, vo, yo, bo, xo, So } from './pages/PublicPages';
import { Co } from './pages/AdminDashboard';

var wo=({children:e})=>{let{isAdminAuthenticated:t}=tr();return t?(0,B.jsx)(B.Fragment,{children:e}):(0,B.jsx)(Ft,{to:`/admin/login`,replace:!0})},To=()=>{let e=ut();return _.useEffect(()=>{window.scrollTo(0,0)},[e.pathname]),null},Eo=()=>{let e=ut().pathname.startsWith(`/admin`),{isDark:t,backgroundStyle:n}=tr();return(0,B.jsxs)(`div`,{className:`min-h-screen flex flex-col transition-colors duration-300 ${t?n===`pure-black`?`bg-black text-slate-100`:n===`slate`?`bg-slate-950 text-slate-100`:`bg-[#060608] text-slate-100`:`bg-slate-50 text-slate-800`}`,children:[(0,B.jsx)(no,{}),(0,B.jsx)(To,{}),!e&&(0,B.jsx)(Za,{}),(0,B.jsx)(`main`,{className:`flex-grow`,children:(0,B.jsxs)(Rt,{children:[(0,B.jsx)(It,{path:`/`,element:(0,B.jsx)(io,{})}),(0,B.jsx)(It,{path:`/about`,element:(0,B.jsx)(ao,{})}),(0,B.jsx)(It,{path:`/biography`,element:(0,B.jsx)(oo,{})}),(0,B.jsx)(It,{path:`/all-information`,element:(0,B.jsx)(so,{})}),(0,B.jsx)(It,{path:`/education`,element:(0,B.jsx)(co,{})}),(0,B.jsx)(It,{path:`/skills`,element:(0,B.jsx)(lo,{})}),(0,B.jsx)(It,{path:`/services`,element:(0,B.jsx)(uo,{})}),(0,B.jsx)(It,{path:`/projects`,element:(0,B.jsx)(po,{})}),(0,B.jsx)(It,{path:`/experience`,element:(0,B.jsx)(mo,{})}),(0,B.jsx)(It,{path:`/achievements`,element:(0,B.jsx)(ho,{})}),(0,B.jsx)(It,{path:`/gallery`,element:(0,B.jsx)(_o,{})}),(0,B.jsx)(It,{path:`/blog`,element:(0,B.jsx)(vo,{})}),(0,B.jsx)(It,{path:`/social-media`,element:(0,B.jsx)(yo,{})}),(0,B.jsx)(It,{path:`/contact`,element:(0,B.jsx)(bo,{})}),(0,B.jsx)(It,{path:`/cv`,element:(0,B.jsx)(xo,{})}),(0,B.jsx)(It,{path:`/admin/login`,element:(0,B.jsx)(So,{})}),(0,B.jsx)(It,{path:`/admin`,element:(0,B.jsx)(wo,{children:(0,B.jsx)(Co,{})})}),(0,B.jsx)(It,{path:`/admin/dashboard`,element:(0,B.jsx)(wo,{children:(0,B.jsx)(Co,{})})}),(0,B.jsx)(It,{path:`*`,element:(0,B.jsx)(Ft,{to:`/`,replace:!0})})]})}),!e&&(0,B.jsx)($a,{}),!e&&(0,B.jsx)(to,{}),!e&&(0,B.jsx)(eo,{})]})};

export function Do(){return(0,B.jsx)(er,{children:(0,B.jsx)(Sn,{children:(0,B.jsx)(Eo,{})})})}
export default Do;
