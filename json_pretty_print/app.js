const { Button, Box } = MaterialUI;

function App() {
    const [rawJson, setRawJson] = React.useState("");
    const [prettyJson, setPrettyJson] = React.useState("");

    const prettyPrint = () => {
        try {
            const parsed = JSON.parse(rawJson);
            setPrettyJson(JSON.stringify(parsed, null, 2));
        } catch (e) {
            setPrettyJson("❌ Invalid JSON");
        }
    };

    const exportJson = () => {
        if (!prettyJson) return;

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const filename = `pretty-json-${timestamp}.json`;

        const blob = new Blob([prettyJson], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
    };

    return (
        // React.createElement("div", { className: "container" },

        //     React.createElement("div", { className: "left-pane" },
        //         React.createElement("textarea", {
        //             placeholder: "Paste raw JSON here...",
        //             value: rawJson,
        //             onChange: (e) => setRawJson(e.target.value)
        //         })
        //     ),

        //     React.createElement("div", { className: "right-pane" },
        //         React.createElement("pre", null, prettyJson || "Pretty JSON output will appear here...")
        //     )
        // )

        React.createElement(Box, { id: "app", sx: { height: "100%" } },

            React.createElement(Box, { sx: { p: 2, display: "flex", gap: 2 } },
                React.createElement(Button, { variant: "contained", onClick: prettyPrint }, "Pretty Print"),
                React.createElement(Button, { variant: "outlined", onClick: exportJson }, "Export JSON")
            ),

            React.createElement("div", { className: "container" },

                React.createElement("div", { className: "left-pane" },
                    React.createElement("textarea", {
                        placeholder: "Input JSON",
                        value: rawJson,
                        onChange: (e) => setRawJson(e.target.value)
                    })
                ),

                React.createElement("div", { className: "right-pane" },
                    React.createElement("pre", null, prettyJson || "Output JSON")
                )
            )

        )




        // React.createElement(Box, { id: "app", sx: { height: "100%" } },

        //   React.createElement(Box, { sx: { p: 2, display: "flex", gap: 2 } },
        //     React.createElement(Button, { variant: "contained", onClick: prettyPrint }, "Pretty Print"),
        //     React.createElement(Button, { variant: "outlined", onClick: exportJson }, "Export JSON")
        //   ),

        //   React.createElement("div", { className: "container" },
        //     React.createElement("textarea", {
        //       placeholder: "Paste raw JSON here...",
        //       value: rawJson,
        //       onChange: (e) => setRawJson(e.target.value)
        //     }),

        //     React.createElement("pre", null, prettyJson || "Pretty JSON output will appear here...")
        //   )
        // )
    );
}

ReactDOM.render(React.createElement(App), document.getElementById("root"));
