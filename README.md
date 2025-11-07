
  # ALDO Sales Associate App (Copy)

  This is a code bundle for ALDO Sales Associate App (Copy). The original project is available at https://www.figma.com/design/3maZHz9PxxNXd1P6n85UWi/ALDO-Sales-Associate-App--Copy-.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## External Agent Integration

  The app communicates with external AI agents via HTTP API. 

  ### Quick Start with Test Agent

  1. **Install dependencies for test server:**
     ```bash
     npm install express cors
     ```

  2. **Start the test agent server:**
     ```bash
     node test-agent-server.js
     ```

  3. **Start the ALDO app:**
     ```bash
     npm run dev
     ```

  4. **Test the integration:**
     - Click the "Ask Agent" button (floating button in bottom right)
     - Try the voice assistant or scanner buttons
     - Watch the console logs in both the app and agent server

  ### Documentation

  - `EXTERNAL_AGENT_API.md` - Complete API documentation for your agent
  - `AGENT_INTEGRATION.md` - Internal interface documentation
  - `test-agent-server.js` - Example agent implementation

  ### Agent Endpoint

  Default: `http://localhost:5000/agent`

  Change in `AgentController.ts` constructor to use your own endpoint.
  