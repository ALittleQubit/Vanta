import type { Component } from 'solid-js';
import {Route,Router, A } from "@solidjs/router";
import logo from './logo.svg';
import styles from './App.module.css';
import NavBar from "./components/navbar"
import Chats_p from './pages/Chats_p';
import Calls_p from './pages/Calls_p';
import Communities_p from './pages/Communities_p';
import Feed_p from './pages/Feed_p';
import Security_p from './pages/Security_p';
function RootLayout(props: { children: any }) {
  return (
    <>
      <NavBar />
      <main>{props.children}</main>
    </>
  );
}
const App: Component = () => {
  return (
    <div class="screen">
    <Router root={RootLayout}>
        
        <Route path="/chats" component={Chats_p} />
        <Route path="/calls" component={Calls_p} />
        <Route path="/communities" component={Communities_p} />
        <Route path="/feed" component={Feed_p} />
        <Route path="/security" component={Security_p} />
      </Router>
      </div>
  );
};

export default App;
