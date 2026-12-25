// This file is used to setup the testing environment for Vitest. It is automatically loaded.

import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";


afterEach(cleanup); // clears the screen so tests dont interefere with each other