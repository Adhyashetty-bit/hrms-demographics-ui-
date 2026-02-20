import { BrowserRouter } from "react-router-dom";
import { Routes as RouterRoutes, Route } from "react-router-dom";
import App from "./App";


const Routes = () => {
    return (
        <div>
            <BrowserRouter>
                <RouterRoutes>
                    <Route path="*" element={<App />} />
                </RouterRoutes>
            </BrowserRouter>
        </div>
    );
}

export default Routes;