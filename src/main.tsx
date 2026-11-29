import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router';
import {ThemeProvider} from "@emotion/react";

import App from './App.tsx'
import {theme} from "./theme/theme.ts";
import {AuthProvider} from "./context/AuthContext.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <ThemeProvider theme={theme}>
                    <App/>
                </ThemeProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>,
)