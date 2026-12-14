/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LayoutWrapper } from './layouts/LayoutWrapper';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <LayoutWrapper>
          <AppRoutes />
        </LayoutWrapper>
      </BrowserRouter>
    </ThemeProvider>
  );
}
