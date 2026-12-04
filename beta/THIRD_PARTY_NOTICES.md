# Open Intelligent UI

The ordered CSS/HTML/JavaScript artifact contract and bounded iframe resize pattern
in `src/features/intelligent-ui/` are adapted from
[CopilotKit/OpenIntelligentUI](https://github.com/CopilotKit/OpenIntelligentUI).
Chnk it's transport, persistence, UI, and restricted iframe bridge are local
implementations. This integration does not bundle the upstream application,
CopilotKit runtime, Jev router or Python agent.

Visualization libraries are installed as pinned npm packages and bundled locally:
Three.js, D3, Chart.js, GSAP and Leaflet. Each emitted JavaScript asset includes
the actual redistribution notices of its bundled packages. These notices also
travel with self-contained HTML exports. GSAP retains its standard license;
it is not covered by the MIT attribution below. No third-party CDN is required.

The MIT License

Copyright (c) Atai Barkai

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
