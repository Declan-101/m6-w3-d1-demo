import {NavLink,Switch,Route,Redirect} from 'react-router-dom';
import BarChart from './demos/BarChart';
import Spheres from './demos/Spheres';
import Tree from './demos/Tree';
import './styles.css';
export default function App(){return <main><header><div><p className="eyebrow">WEB403 / WEEK 7 / DAY 1</p><h1>Animation lab.</h1><p>Three original demos. One React application.</p></div></header><nav aria-label="Animation demos"><NavLink to="/bars">01 · Bar chart</NavLink><NavLink to="/spheres">02 · Spheres</NavLink><NavLink to="/tree">03 · Tree</NavLink></nav><section className="panel"><Switch><Route path="/bars" component={BarChart}/><Route path="/spheres" component={Spheres}/><Route path="/tree" component={Tree}/><Redirect to="/bars"/></Switch></section><footer>Declan Wilde · Assigned CodeSandbox demos combined locally. Original sources and integration changes are documented in README.</footer></main>;}
