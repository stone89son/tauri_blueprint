import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "@blueprintjs/core/lib/css/blueprint.css";

import {
    Button, ButtonGroup, Card,
    Classes, Elevation, Icon, Menu, MenuDivider, MenuItem
} from "@blueprintjs/core";
import "./App.css";
import FilmSelect from "./Components/FilmSelect";

function App() {
    const [greetMsg, setGreetMsg] = useState("");
    const [name, setName] = useState("");

    async function greet() {
        // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
        setGreetMsg(await invoke("greet", { name }));
    }

    const handleClick = async () => {
        setGreetMsg(await invoke("my_rust_function", { name: "Alice" }));
    };

    return (
        <main className="container">
            <div style={{ paddingTop: 300 }}>
                <FilmSelect />
            </div>
        </main>
    );
}

export default App;