import { createSignal, createMemo, For } from 'solid-js';
import type { Component } from 'solid-js';
import Search from '../components/icos/search';
const Chats_p: Component = () =>{
    return (
        <div class="chats">
            <div class="chat-list">
                <div class="chat-header">
                    <h1>Chats</h1>
                    <button class="r10 nonaccented">+</button>
                </div>
                <div class="search-bar r10">
                    <Search/>
                    <input class="search" placeholder='Search...'></input>
                </div>
                <div class="chat-item">
                    <div class="rau user-icon">
                        <h2>PH</h2>
                    </div>
                    <div class="user-2-chat">
                        <h3>
                            Place Holder
                        </h3>
                        <p class="contents">
                            Chat Placeholder
                        </p>
                    </div>
                    <div class="time-2-recieved">
                        <p class='contents'> 20:42</p>
                        <span class='active'>4</span>
                    </div>
                </div>
            </div>
            <div class="chat">
                
            </div>
        </div>
    )
}
export default Chats_p;