import { createSignal, createMemo, For } from 'solid-js';
import type { Component } from 'solid-js';
import Calls from "./icos/calls"
import Chat from "./icos/chat"
import Communities from "./icos/communities"
import Feed from "./icos/feed"
import Security from "./icos/security"
import {A } from "@solidjs/router";
const NavBar: Component = () =>{
    return (
        <div class="navbar">
            <div class="navel title">
            <p class="mono-txt focus">VANTA</p>
            </div>
            <A class="navel navch  r10" activeClass="active" href="/chats">
                <Chat/>
                </A>
            <A class="navel navch  r10" activeClass="active" href="/feed">
                <Feed/> 
            </A>
            <A class="navel navch  r10" activeClass="active" href="/communities">
                <Communities/>
            </A>
            <A class="navel navch  r10" activeClass="active" href="/calls"> 
                <Calls/>
            </A>
            <A class="navel navch  r10" activeClass="active" href="/security">
                <Security/>
            </A>
        </div>
    )
}
export default NavBar;