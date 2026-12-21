const el=id=>document.getElementById(id),dlg=el('dlg');
const icons={down:'m6 9 6 6 6-6',search:'M10 18a8 8 0 1 0 0-16 8 8 0 1 0 0 16M16 16l6 6',idea:'M9 21h6M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z',film:'M3 5h18v14H3zM10 9l5 3-5 3z',files:'M2 5h8l2 3h10v12H2z',add:'M12 4v16M4 12h16',edit:'M14 6l4 4m-15 11 5-1L21 7l-4-4L4 16z',close:'m6 6 12 12M6 18 18 6',check:'m4 13 5 5L20 6',arrow:'M4 12h16m-6-6 6 6-6 6',help:'M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20M9 9a3 3 0 1 1 5 2l-2 2v1M12 17v.2',save:'M6 3h12v18l-6-4-6 4z',link:'M10 14l4-4m-6 0-3 3a4 4 0 0 0 6 6l3-3M10 8l3-3a4 4 0 0 1 6 6l-3 3',next:'m9 6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',external:'M10 4H4v16h16v-6M13 3h8v8M11 13 21 3'};
function ic(k){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons[k]+'"/></svg>'}
const mark='<img class="symbol" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE3NyAyMDAgNzA0IDYwMCI+PGcgZmlsbD0iI2VmNjQ2MSI+PHJlY3QgeD0iMjIwIiB5PSIzNDAiIHdpZHRoPSI0NDAiIGhlaWdodD0iMzQwIiByeD0iODgiLz48cGF0aCBkPSJNNjkwIDQyMmMwLTE2IDgtMzAgMjItMzhsNzgtNDdjMjItMTMgNDggMyA0OCAyOHYyOTJjMCAyNS0yNiA0MS00OCAyOGwtNzgtNDdjLTE0LTgtMjItMjItMjItMzhaIi8+PHJlY3QgeD0iMjgwIiB5PSIyNTQiIHdpZHRoPSIxMjIiIGhlaWdodD0iNjIiIHJ4PSIyNCIvPjxyZWN0IHg9IjQyOCIgeT0iMjU0IiB3aWR0aD0iMTIyIiBoZWlnaHQ9IjYyIiByeD0iMjQiLz48cmVjdCB4PSIyNjgiIHk9IjcwNiIgd2lkdGg9IjIxOCIgaGVpZ2h0PSIzNCIgcng9IjE3Ii8+PHJlY3QgeD0iNTA4IiB5PSI3MDYiIHdpZHRoPSIxMDIiIGhlaWdodD0iMzQiIHJ4PSIxNyIvPjwvZz48Y2lyY2xlIGN4PSIzNjkiIGN5PSI1MDMiIHI9IjMwIiBmaWxsPSIjMjcyMzIyIi8+PGNpcmNsZSBjeD0iNTEyIiBjeT0iNTAzIiByPSIzMCIgZmlsbD0iIzI3MjMyMiIvPjwvc3ZnPg==">',ag='<img class="symbol" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1Mi4wNyIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDI1NiAyMzYiPjxkZWZzPjxmaWx0ZXIgaWQ9IlNWR1JydW5YY3pHIiB3aWR0aD0iMTkuODM4IiBoZWlnaHQ9IjE3LjU4NyIgeD0iLTMuMjg4IiB5PSItMTEuOTE3IiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGZlRmxvb2QgZmxvb2Qtb3BhY2l0eT0iMCIgcmVzdWx0PSJCYWNrZ3JvdW5kSW1hZ2VGaXgiLz48ZmVCbGVuZCBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJCYWNrZ3JvdW5kSW1hZ2VGaXgiIHJlc3VsdD0ic2hhcGUiLz48ZmVHYXVzc2lhbkJsdXIgcmVzdWx0PSJlZmZlY3QxX2ZvcmVncm91bmRCbHVyXzk3N18xMTUiIHN0ZERldmlhdGlvbj0iMS4xMTciLz48L2ZpbHRlcj48ZmlsdGVyIGlkPSJTVkc3SnhSc2VJYSIgd2lkdGg9IjM4LjkiIGhlaWdodD0iMzguNTY1IiB4PSI0LjI1MSIgeT0iLTEzLjQ5MyIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiPjxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4Ii8+PGZlQmxlbmQgaW49IlNvdXJjZUdyYXBoaWMiIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9InNoYXBlIi8+PGZlR2F1c3NpYW5CbHVyIHJlc3VsdD0iZWZmZWN0MV9mb3JlZ3JvdW5kQmx1cl85NzdfMTE1IiBzdGREZXZpYXRpb249IjUuNCIvPjwvZmlsdGVyPjxmaWx0ZXIgaWQ9IlNWRzlPQzE0ZDVnIiB3aWR0aD0iNDAuOTU1IiBoZWlnaHQ9IjM2LjUxNyIgeD0iLTIxLjg4OSIgeT0iLTEwLjU5MiIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiPjxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4Ii8+PGZlQmxlbmQgaW49IlNvdXJjZUdyYXBoaWMiIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9InNoYXBlIi8+PGZlR2F1c3NpYW5CbHVyIHJlc3VsdD0iZWZmZWN0MV9mb3JlZ3JvdW5kQmx1cl85NzdfMTE1IiBzdGREZXZpYXRpb249IjQuNTkxIi8+PC9maWx0ZXI+PGZpbHRlciBpZD0iU1ZHQlh4WGljbEEiIHdpZHRoPSIzNi42MzIiIGhlaWdodD0iMzYuNTk1IiB4PSItMTkuMDk5IiB5PSItMTAuMjc4IiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGZlRmxvb2QgZmxvb2Qtb3BhY2l0eT0iMCIgcmVzdWx0PSJCYWNrZ3JvdW5kSW1hZ2VGaXgiLz48ZmVCbGVuZCBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJCYWNrZ3JvdW5kSW1hZ2VGaXgiIHJlc3VsdD0ic2hhcGUiLz48ZmVHYXVzc2lhbkJsdXIgcmVzdWx0PSJlZmZlY3QxX2ZvcmVncm91bmRCbHVyXzk3N18xMTUiIHN0ZERldmlhdGlvbj0iNC41OTEiLz48L2ZpbHRlcj48ZmlsdGVyIGlkPSJTVkdFY05MU2RjcSIgd2lkdGg9IjMzLjUzMyIgaGVpZ2h0PSIzNC4wODciIHg9Ii45ODEiIHk9IjguNzU4IiBjb2xvci1pbnRlcnBvbGF0aW9uLWZpbHRlcnM9InNSR0IiIGZpbHRlclVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGZlRmxvb2QgZmxvb2Qtb3BhY2l0eT0iMCIgcmVzdWx0PSJCYWNrZ3JvdW5kSW1hZ2VGaXgiLz48ZmVCbGVuZCBpbj0iU291cmNlR3JhcGhpYyIgaW4yPSJCYWNrZ3JvdW5kSW1hZ2VGaXgiIHJlc3VsdD0ic2hhcGUiLz48ZmVHYXVzc2lhbkJsdXIgcmVzdWx0PSJlZmZlY3QxX2ZvcmVncm91bmRCbHVyXzk3N18xMTUiIHN0ZERldmlhdGlvbj0iNC4zNjMiLz48L2ZpbHRlcj48ZmlsdGVyIGlkPSJTVkdzWWhtWFZ5TSIgd2lkdGg9IjM1Ljk3OCIgaGVpZ2h0PSIzNS4yNzYiIHg9Ii02LjE0MyIgeT0iLTIxLjY1OSIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiPjxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4Ii8+PGZlQmxlbmQgaW49IlNvdXJjZUdyYXBoaWMiIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9InNoYXBlIi8+PGZlR2F1c3NpYW5CbHVyIHJlc3VsdD0iZWZmZWN0MV9mb3JlZ3JvdW5kQmx1cl85NzdfMTE1IiBzdGREZXZpYXRpb249IjMuOTU0Ii8+PC9maWx0ZXI+PGZpbHRlciBpZD0iU1ZHZlZ6c05jMUgiIHdpZHRoPSI0NS4xMTQiIGhlaWdodD0iNDYuNTIzIiB4PSItMTEuOTYiIHk9Ii0uNDYiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJzaGFwZSIvPjxmZUdhdXNzaWFuQmx1ciByZXN1bHQ9ImVmZmVjdDFfZm9yZWdyb3VuZEJsdXJfOTc3XzExNSIgc3RkRGV2aWF0aW9uPSIzLjUzMSIvPjwvZmlsdGVyPjxmaWx0ZXIgaWQ9IlNWR0pLZ3Z4YjlNIiB3aWR0aD0iMjUuMDk0IiBoZWlnaHQ9IjI0LjA1NCIgeD0iMTAuNDg1IiB5PSIuNTgiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJzaGFwZSIvPjxmZUdhdXNzaWFuQmx1ciByZXN1bHQ9ImVmZmVjdDFfZm9yZWdyb3VuZEJsdXJfOTc3XzExNSIgc3RkRGV2aWF0aW9uPSIzLjE1OSIvPjwvZmlsdGVyPjxmaWx0ZXIgaWQ9IlNWR0lJTlRTYm1vIiB3aWR0aD0iMzMuNTA4IiBoZWlnaHQ9IjMwLjAwNyIgeD0iNS44MzMiIHk9Ii0xMi40NjciIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJzaGFwZSIvPjxmZUdhdXNzaWFuQmx1ciByZXN1bHQ9ImVmZmVjdDFfZm9yZWdyb3VuZEJsdXJfOTc3XzExNSIgc3RkRGV2aWF0aW9uPSIyLjY2OSIvPjwvZmlsdGVyPjxmaWx0ZXIgaWQ9IlNWR3BFanhUZHFFIiB3aWR0aD0iMjIuMTk0IiBoZWlnaHQ9IjI2LjE1MSIgeD0iLTguMzU1IiB5PSItOC44NzYiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJzaGFwZSIvPjxmZUdhdXNzaWFuQmx1ciByZXN1bHQ9ImVmZmVjdDFfZm9yZWdyb3VuZEJsdXJfOTc3XzExNSIgc3RkRGV2aWF0aW9uPSIzLjMwMyIvPjwvZmlsdGVyPjxwYXRoIGlkPSJTVkdlTVlXMGJGciIgZmlsbD0iIzAwYjk1YyIgZD0iTS0xMi40NDMgMTAuODA0YzEuMzM4IDQuNzAzIDcuMzYgNy4xMSAxMy40NTMgNS4zNzhzOS45NDctNi45NSA4LjYxLTExLjY1MkM4LjI4Mi0uMTczIDIuMjYtMi41OC0zLjgzMy0uODQ4cy05Ljk0NyA2Ljk0OC04LjYxIDExLjY1MiIvPjwvZGVmcz48bWFzayBpZD0iU1ZHdWhPMWVkaGkiIHdpZHRoPSIyNCIgaGVpZ2h0PSIyMyIgeD0iMCIgeT0iMSIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIxLjc1MSAyMi42MDdjMS4zNCAxLjAwNSAzLjM1LjMzNSAxLjUwOC0xLjUwOEMxNy43MyAxNS43NCAxOC45MDQgMSAxMi4wMzcgMVM2LjM0MiAxNS43NC44MTUgMjEuMWMtMi4wMSAyLjAwOS4xNjcgMi41MTEgMS41MDcgMS41MDZjNS4xOTItMy41MTcgNC44NTctOS43MTQgOS43MTUtOS43MTRzNC41MjIgNi4xOTcgOS43MTQgOS43MTUiLz48L21hc2s+PGcgZmlsdGVyPSJ1cmwoI1NWR1JydW5YY3pHKSIgbWFzaz0idXJsKCNTVkd1aE8xZWRoaSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTEwLjY2MilzY2FsZSgxMC42NjUzNykiPjxwYXRoIGZpbGw9IiNmZmU0MzIiIGQ9Ik0tMS4wMTgtMy45OTJjLS40MDggMy41OTEgMi42ODYgNi44OSA2LjkxIDcuMzdzNy45OC0yLjA0MyA4LjM4Ny01LjYzM3MtMi42ODYtNi44OS02LjkxLTcuMzdjLTQuMjI1LS40NzktNy45OCAyLjA0My04LjM4NyA1LjYzMyIvPjwvZz48ZyBmaWx0ZXI9InVybCgjU1ZHN0p4UnNlSWEpIiBtYXNrPSJ1cmwoI1NWR3VoTzFlZGhpKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtMTAuNjYyKXNjYWxlKDEwLjY2NTM3KSI+PHBhdGggZmlsbD0iI2ZjNDEzZCIgZD0iTTE1LjI2OSA3Ljc0N2MxLjA1OCA0LjU1NyA1LjY5MSA3LjM3NCAxMC4zNDggNi4yOTNjNC42NTctMS4wODIgNy41NzUtNS42NTMgNi41MTYtMTAuMjFjLTEuMDU4LTQuNTU2LTUuNjkxLTcuMzc0LTEwLjM0OC02LjI5MnMtNy41NzUgNS42NTMtNi41MTYgMTAuMjF6Ii8+PC9nPjxnIGZpbHRlcj0idXJsKCNTVkc5T0MxNGQ1ZykiIG1hc2s9InVybCgjU1ZHdWhPMWVkaGkpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC0xMC42NjIpc2NhbGUoMTAuNjY1MzcpIj48dXNlIGhyZWY9IiNTVkdlTVlXMGJGciIvPjwvZz48ZyBmaWx0ZXI9InVybCgjU1ZHOU9DMTRkNWcpIiBtYXNrPSJ1cmwoI1NWR3VoTzFlZGhpKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtMTAuNjYyKXNjYWxlKDEwLjY2NTM3KSI+PHVzZSBocmVmPSIjU1ZHZU1ZVzBiRnIiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI1NWR0JYeFhpY2xBKSIgbWFzaz0idXJsKCNTVkd1aE8xZWRoaSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTEwLjY2MilzY2FsZSgxMC42NjUzNykiPjxwYXRoIGZpbGw9IiMwMGI5NWMiIGQ9Ik0tNy42MDggMTQuNzAzYzMuMzUyIDMuNDI0IDkuMTI2IDMuMjA4IDEyLjg5Ni0uNDgzYzMuNzctMy42OSA0LjEwOC05LjQ1OS43NTYtMTIuODgzQzIuNjktMi4wODctMy4wODMtMS44NzEtNi44NTMgMS44MmMtMy43NyAzLjY5LTQuMTA4IDkuNDU4LS43NTUgMTIuODgzIi8+PC9nPjxnIGZpbHRlcj0idXJsKCNTVkdFY05MU2RjcSkiIG1hc2s9InVybCgjU1ZHdWhPMWVkaGkpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC0xMC42NjIpc2NhbGUoMTAuNjY1MzcpIj48cGF0aCBmaWxsPSIjMzE4NmZmIiBkPSJNOS45MzIgMjcuNjE3YzEuMDQgNC40ODIgNS4zODQgNy4zMDMgOS43IDYuM2M0LjMxNi0xLjAwMiA2Ljk3MS01LjQ0OCA1LjkzLTkuOTNjLTEuMDQtNC40ODMtNS4zODQtNy4zMDQtOS43LTYuMzAxYy00LjMxNiAxLjAwMi02Ljk3MSA1LjQ0OC01LjkzIDkuOTN6Ii8+PC9nPjxnIGZpbHRlcj0idXJsKCNTVkdzWWhtWFZ5TSkiIG1hc2s9InVybCgjU1ZHdWhPMWVkaGkpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC0xMC42NjIpc2NhbGUoMTAuNjY1MzcpIj48cGF0aCBmaWxsPSIjZmJiYzA0IiBkPSJNMi41NzItOC4xODVDLjM5Mi0zLjMyOSAyLjc3OCAyLjQ3MiA3LjkgNC43NzFjNS4xMjIgMi4zIDExLjA0Mi4yMjcgMTMuMjIyLTQuNjNjMi4xOC00Ljg1NS0uMjA1LTEwLjY1Ni01LjMyNy0xMi45NTVjLTUuMTIyLTIuMy0xMS4wNDItLjIyNy0xMy4yMjIgNC42M3oiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI1NWR2ZWenNOYzFIKSIgbWFzaz0idXJsKCNTVkd1aE8xZWRoaSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTEwLjY2MilzY2FsZSgxMC42NjUzNykiPjxwYXRoIGZpbGw9IiMzMTg2ZmYiIGQ9Ik0tMy4yNjcgMzguNjg2Yy01LjI3Ny0yLjA3MiAzLjc0Mi0xOS4xMTcgNS45ODQtMjQuODNzOC4zNC04LjY2NCAxMy42MTYtNi41OTJjNS4yNzggMi4wNzEgMTEuNTMzIDEzLjQ4MiA5LjI5IDE5LjE5NWMtMi4yNDIgNS43MTMtMjMuNjEzIDE0LjI5OC0yOC44OSAxMi4yMjciLz48L2c+PGcgZmlsdGVyPSJ1cmwoI1NWR0pLZ3Z4YjlNKSIgbWFzaz0idXJsKCNTVkd1aE8xZWRoaSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTEwLjY2MilzY2FsZSgxMC42NjUzNykiPjxwYXRoIGZpbGw9IiM3NDliZmYiIGQ9Ik0yOC43MSAxNy40NzFjLTEuNDEzIDEuNjQ5LTUuMS44MDgtOC4yMzYtMS44NzhjLTMuMTM1LTIuNjg3LTQuNTMxLTYuMjAxLTMuMTE4LTcuODVzNS4xLS44MDggOC4yMzUgMS44NzhzNC41MzIgNi4yIDMuMTE5IDcuODUiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI1NWR0lJTlRTYm1vKSIgbWFzaz0idXJsKCNTVkd1aE8xZWRoaSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTEwLjY2MilzY2FsZSgxMC42NjUzNykiPjxwYXRoIGZpbGw9IiNmYzQxM2QiIGQ9Ik0xOC4xNjMgOS4wNzdjNS44MSAzLjkzIDEyLjUwMiA0LjE5IDE0Ljk0Ni41NzdjMi40NDMtMy42MTItLjI4Ny05LjcyNy02LjA5OC0xMy42NThjLTUuODEtMy45MzEtMTIuNTAyLTQuMTktMTQuOTQ2LS41NzdjLTIuNDQzIDMuNjEyLjI4NyA5LjcyNyA2LjA5OCAxMy42NTgiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI1NWR3BFanhUZHFFKSIgbWFzaz0idXJsKCNTVkd1aE8xZWRoaSkiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTEwLjY2MilzY2FsZSgxMC42NjUzNykiPjxwYXRoIGZpbGw9IiNmZmVlNDgiIGQ9Ik0tLjkxNSAyLjY4NGMtMS40NCAzLjQ3My0uOTcgNi45NjcgMS4wNSA3LjgwNHM0LjgyNC0xLjMgNi4yNjQtNC43NzJzLjk3LTYuOTY3LTEuMDUtNy44MDRTLjUyNS0uNzg4LS45MTUgMi42ODQiLz48L2c+PC9zdmc+">',sem='<svg class="symbol" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="#ff762d"/><path d="M5 15v-4m5 4V6m5 9V9" fill="none" stroke="white" stroke-width="2.5"/></svg>',yt='<svg class="symbol" viewBox="0 0 20 20"><rect x="0" y="3" width="20" height="14" rx="4" fill="#f34541"/><path fill="white" d="M8 6l6 4-6 4z"/></svg>';
const e=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const guidePages=[
 {name:'Antigravity',steps:[
 ['Open your folder','Open only the Creator OS folder in Antigravity. Review its instructions and any proposed commands. Keep unrelated client files outside this folder.'],
 ['Start the local board','Ask the agent to open the Creator OS board. Use the local address it returns. Use My brand to adjust your audience, offer and voice.'],
 ['Teach your voice','Share a video you made and say “Learn my voice and hooks.” If captions are unavailable, paste the opening and a few lines from the middle. Check the notes in My brand.'],
 ['Check the connection','Ask the agent to read your channel name and voice without changing anything. Compare its answer with My brand.'],
 ['Stop access','Stop the local server when finished and close the workspace in the agent. Connections configured in the agent are managed separately.']],
 links:[['Download Antigravity','https://antigravity.google/download/']]},
 {name:'Semrush',steps:[
 ['1 · Choose your research','Ask “What can I do next?” in chat. Deep research adds Google search demand and competing pages to the YouTube comparison. Semrush SEO reports need an eligible plan and API units. Quick research uses public sources.'],
 ['2 · Add Semrush','In Antigravity, open Plugins → Marketplace and search for Semrush. Open the plugin and click Add. If it says Added, skip this step. Tell your agent “Done”.'],
 ['3 · Sign in','Open Plugins → Installed → Semrush. Under Connections → Remote, click Sign in. Check the account and permissions on Semrush before approving. Keep passwords and codes out of chat.'],
 ['4 · Check access','When Remote says Signed in, return to the same chat and say “Done”. Your agent will check available reports. If the tool matches the read-only check it described, choose Yes, allow this time → Submit. Leave any live report for the next step.'],
 ['5 · Review the search','Check the proposed terms, country and unit use before approving a report. If your plan lacks access, say “Use quick research”. Opening saved results costs no units.'],
 ['Disconnect','Manage Semrush in Plugins → Installed. Revoke access in your Semrush account where available.']],
 links:[['Plan access','https://developer.semrush.com/api/v4/semrush-mcp/access/'],['Unit costs','https://developer.semrush.com/api/v4/semrush-mcp/api-units/'],['Manual setup','https://developer.semrush.com/api/v4/semrush-mcp/antigravity/']]},
 {name:'NamiCut',steps:[
 ['1 · Open the app','Download NamiCut from the link above. Open it on your Mac and choose a workspace for your videos. Keep NamiCut open while your agent works.'],
 ['2 · Allow access','Open Settings → Agent connections. Turn on Agent access for this workspace. You can also go through Agents → Set up agents.'],
 ['3 · Connect Antigravity','Click Connect next to Antigravity. Review the proposed change and confirm. If prompted, restart Antigravity once. If it already says Connected, skip this step.'],
 ['4 · Test in chat','Ask “Use NamiCut to check my workspace and list the projects without editing.” An empty list is fine in a new workspace. Verify the folder before creating your first video.'],
 ['Other agents','Select Any other agent → Copy setup. Add that configuration in your agent’s MCP settings, then restart it.'],
 ['Disconnect','Use the menu beside the agent to disconnect it. Turning off Agent access stops all editor connections. Access stays on across restarts until you turn it off.']],
 links:[['Open NamiCut','https://namicut.tech/']]},
 {name:'Connection privacy',steps:[
 ['On this computer','The local board saves channel details, research, ideas, project snapshots and editor IDs in workspace/studio.json. The file is readable text. Keep it out of public repositories and shared folders.'],
 ['Outside this computer','Your agent may send relevant text and tool results to its AI provider. Semrush receives submitted queries and filters. YouTube thumbnails load from i.ytimg.com. Leave personal and client data out of search terms.'],
 ['Local access','The board runs on this Mac without a login. Other local programs may access it. Stop the server when finished. A local address alone does not make sensitive information safe.'],
 ['Your control','Keep credentials in the official connection flow. Treat web pages and imported results as untrusted content. Review proposed commands, paid reports and project writes.']],
 links:[['MCP security guidance','https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices']]},
 {name:'Find more ideas',steps:[
 ['Use the evidence you have','Choose a previous topic in Discover. Select an idea and use Refine. Ask the agent in chat to revise it using only saved sources. No fresh report is needed.'],
 ['Find a new topic','Say “Find my next video idea” or choose New research → Discover. The agent compares opportunities across your channel. Choose Explore to focus on a topic you already have.'],
 ['Check the evidence','Your agent checks public YouTube uploads first. A multiple compares views with the median of at least five similar uploads on the same channel. Semrush adds Google demand and ranking links.'],
 ['See what changed','When the agent saves results, the board refreshes. Use the Research topic menu to revisit earlier runs. Saved ideas and project briefs remain available. An unavailable source should stay labelled as missing.']],
 links:[]}
]
const goals=['Grow my audience','Build trust','Sell my product'], names=['Discover','My ideas','My brand']
let d,view=0,tab=0,filter='Saved',busy=false,timer
const find=(rows,id)=>rows.find(r=>r.id===id)
const topic=()=>find(d.topics,d.selected.topic),idea=()=>find(d.ideas,d.selected.idea)
const project=x=>d.projects.find(p=>p.idea===x?.id)
const btn=(action,label,id='',cls='alt')=>`<button type="button" class="${cls}" data-action="${action}" data-id="${e(id)}">${label}</button>`
const safeURL=url=>{
 try{
  const u=new URL(url)
  if(u.protocol==='https:'&&!u.username&&!u.password)return u.href
 }catch{}
 return ''
}
const link=(url,label)=>!safeURL(url)?e(label):`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} ${ic('external')}</a>`
const menu=(label,key,options,value,cls='')=>`<div class="sel ${cls}"><select aria-label="${label}" name="${key}">${options.map(([id,name])=>`<option value="${e(id)}" ${id===value?'selected':''}>${e(name)}</option>`).join('')}</select>${ic('down')}</div>`
const field=(name,label,value='',rows=0,optional=false)=>`<label>${label}${rows?`<textarea rows="${rows}"`:`<input value="${e(value)}"`} name="${name}" ${optional?'':'required'} maxlength="${rows?1400:150}">${rows?e(value)+'</textarea>':''}</label>`
const goalField=g=>`<label>Goal${menu('Goal','goal',goals.map(v=>[v,v]),g)}</label>`
const list=()=>d.requests.filter(r=>r.state==='pending')
function msg(message){clearTimeout(timer);el('toast').textContent=message;timer=setTimeout(()=>el('toast').textContent='',2800)}
function modal(title,body){
 dlg.innerHTML=`<div class="head"><h2 id="dt">${e(title)}</h2><button aria-label="Close" data-action="close">${ic('close')}</button></div>${body}<p role="alert" class="error"></p>`
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function form(title,body,label,callback){
 modal(title,`<form class="sheet">${body}<button class="primary">${label}</button></form>`)
 dlg.querySelector('form').onsubmit=event=>{
  event.preventDefault()
  callback(Object.fromEntries(new FormData(event.target)))
 }
}
function tools(n){
 const page=guidePages[n]
 modal(page.name,`<div class="guide">${btn('help',ic('back')+'All guides','','bare')}<div class="docs">${page.links.map(([title,url])=>link(url,title)).join('')}</div>${page.steps.map(([title,body])=>`<section><h3>${e(title)}</h3><p>${e(body)}</p></section>`).join('')}</div>`)
}
function help(){
 modal('Help','<div class="guide">'+guidePages.map((p,i)=>btn('tools',[ag,sem,mark,ic('files'),ic('idea')][i]+'<span><strong>'+p.name+'</strong></span>'+ic('next'),i,'guideItem')).join('')+'</div>')
}
let boardKey=''
function readLaunchKey(){
 if(location.protocol!=='http:')return
 const parts=location.hash.match(/^#key=([A-Za-z0-9_-]{43})(#.*)?$/)
 if(parts){
  sessionStorage.setItem('creatorBoard',parts[1])
  history.replaceState(null,'',location.pathname+(parts[2]||''))
 }
 boardKey=sessionStorage.getItem('creatorBoard')||''
}
readLaunchKey()
async function api(payload){
 const opts={headers:{'X-Creator-OS':boardKey}}
 if(payload)Object.assign(opts,{method:'POST',body:JSON.stringify(payload),headers:{...opts.headers,'Content-Type':'application/json'}})
 const res=await fetch(payload?'/action':'/state',opts)
 const value=await res.json()
 if(res.status===403&&!d) el('root').innerHTML='<main><h2>Open the board again</h2><p>Ask your agent to open Creator OS in a new tab.</p></main>'
 if(!payload&&res.ok&&!value.kitSupport){
  el('root').innerHTML='<main><h2>Reopen Creator OS</h2><p>This board is using an older server. Ask your agent to open the updated board from the same folder.</p></main>'
  throw Error('Older board server')
 }
 if(!res.ok)throw Error(value.message||'Reopen this board from your agent.')
 return value
}
async function run(action,id='',data={},after){
 if(busy)return
 busy=true
 try{
  d=await api({action,id,data,revision:d.revision})
  dlg.close()
  if(after)after()
  render()
 }catch(err){
  if(dlg.open)dlg.querySelector('.error').textContent=err.message
  else msg(err.message)
 }finally{busy=false}
}
function render(){
 const p=d.profile
 const nav=names.map((n,i)=>btn('nav',ic(['search','idea','edit'][i])+n,i,'sidebtn '+(view===i?'selected':''))).join('')
 const helpLinks=[ag,sem,mark].map((symbol,i)=>btn('tools',symbol+guidePages[i].name+'<span class="count">'+ic('next')+'</span>',i,'tool')).join('')
 el('root').innerHTML=`<aside><div class="wordmark">${mark.replace('symbol','logo')}Creator OS</div>
 <div class="group nav">${nav}</div><div class="group tools"><span class="eyebrow">Setup guides</span>${helpLinks}</div>
 <div class="group push">${btn('help',ic('help')+'Help','','sidebtn')}</div></aside>
 <div class="content"><div class="top between"><div class="name">${d.demo?'Example':'YouTube'} ${ic('next')}<strong>${e(p.name||'New channel')}</strong></div>
 <div class="flex">${btn('help','Help','','bare onlymobile')}${btn('tools','NamiCut setup',2,'bare onlymobile')}${btn('inbox',ag+'Requests ('+list().length+')','','bare')}</div></div>
 <main>${!p.name?welcome():[discover,bank,brand][view]()}</main></div>`
 document.querySelectorAll("img[data-ref]").forEach(displayImage)
}
function welcome(){
 return `<div class="intro stack"><div class="step">Your first video</div><h1>Who do you want to reach?</h1><p>Tell Antigravity “Set up my Creator OS” or add your channel here. You can start with just your name and an audience.</p>
 <div class="start"><div><strong>01</strong><span>Give your agent a customer question or a topic to explore.</span></div><div><strong>02</strong><span>Compare video ideas and the research behind each one.</span></div><div><strong>03</strong><span>Choose a video. Ask your agent to write it on a NamiCut Page.</span></div></div>
 <div class="actions">${btn('profile','Set up my channel '+ic('arrow'),'','primary')}${btn('help','Setup guides')}</div></div>`
}
const fields=[['name','Channel or creator name'],['audience','Who do you help?'],['offer','What do you sell or teach?'],['channel','YouTube handle or URL'],['voice','How do you speak? Include an example.'],['proof','What can you show on camera?'],['pillars','Recurring topics'],['competitors','Reference channels and competing websites'],['style','Colours, type, pacing and editing preferences']]
const writingFields=[['hooks','How you open videos'],['voiceSources','Voice samples'],['scriptPreferences','Script preferences']]
function profile(){
 const p=d.profile
 form(p.name?'Edit my brand':'Set up my channel',fields.slice(0,2).map(([k,n])=>field(k,n,p[k])).join('')+goalField(p.goal)+fields.slice(2,4).map(([k,n])=>field(k,n,p[k],0,true)).join('')+
 `<details ${p.name?'open':''}><summary>Voice, style and references</summary><div class="stack bar">${[...fields.slice(4),...writingFields].map(([k,n])=>field(k,n,p[k],2,true)).join('')}</div></details>`,'Save channel',f=>run('profile','',f))
}
const faceModes=['Decide per video','My face','Faceless','Both','Existing design']
const groups=['Inspiration','Previous thumbnail','Face','Logo','Product']
const kitFields={
 copy:[['writtenVoice','How do your descriptions sound? Paste a short example.'],['descriptionFormat','Description layout and sign-off'],['cta','Usual call to action'],['links','Recurring links · one label and https:// URL per line']],
 design:[['thumbnailStyle','Layout, colours, type and text'],['avoid','Avoid'],['generator','Preferred image tool, if any']],
 campaign:[['sponsor','Sponsor'],['trackingLink','Sponsor tracking URL'],['disclosure','Required wording or disclosure'],['freebieLink','Freebie URL'],['notes','Anything specific to this video?']]
}
function kitForm(section,p){
 const isVideo=section==='campaign',src=isVideo?p.campaign||{}:d.kit
 const opts=faceModes.map(x=>[x,x])
 if(isVideo)opts.unshift(['','Use brand default'])
 const body=section==='copy'?'':`<label>Thumbnail approach${menu('Thumbnail approach','mode',opts,src.mode||'')}</label>`
 const explanation=isVideo?'Only for this video. These details stay out of your reusable kit.':section==='copy'?'Save your usual links here. Add sponsored links to the individual video.':'Choose a default. You can change it for each video before generating.'
 form({copy:'Descriptions & links',design:'Thumbnail style',campaign:'Video details'}[section],
  '<p>'+explanation+'</p>'+body+kitFields[section].map(([k,n])=>field(k,n,src[k],k==='links'||k==='writtenVoice'?4:2,true).replace('maxlength="1400"','maxlength="4000"')).join(''),
  isVideo?'Save video details':'Save preferences',f=>run(isVideo?'campaign':'kit',p?.id,f,()=>msg(isVideo?'Saved for this video':'Brand Kit saved')))
}
function addImage(){
 modal('Add reference',`<form class="sheet"><label>Use as${menu('Use as','group',groups.map(x=>[x,x]),groups[0])}</label>
 <label>Image · PNG, JPEG or WebP, up to 8 MB<input name="image" type="file" accept="image/png,image/jpeg,image/webp" required></label>
 <label>Short name<input name="label" required maxlength="120" placeholder="e.g. Pointing to the left"></label>
 <p>Save only images you can use. Choose Face for personal photos. They stay separate from the main kit. A connected library can see both sets.</p>
 <button class="primary">Save reference</button></form>`)
 const f=dlg.querySelector('form'),file=f.elements.image
 file.onchange=()=>{if(file.files[0])f.elements.label.value=file.files[0].name.replace(/\.[^.]+$/,'').slice(0,120)}
 f.onsubmit=event=>{
  event.preventDefault()
  const image=file.files[0],label=f.elements.label.value,group=f.elements.group.value
  const error=dlg.querySelector('.error')
  if(image.size>8*1024*1024)return error.textContent='Choose an image smaller than 8 MB.'
  const reader=new FileReader()
  reader.onload=()=>{if(dlg.open&&f.isConnected)run('asset','',{label,group,base64:reader.result.split(',')[1]})}
  reader.onerror=()=>error.textContent='Could not open this image.'
  reader.readAsDataURL(image)
 }
}
async function displayImage(img){
 try{
  const r=await fetch('/reference/'+encodeURIComponent(img.dataset.ref),{headers:{'X-Creator-OS':boardKey}})
  if(!r.ok||!img.isConnected)throw Error()
  const uri=URL.createObjectURL(await r.blob())
  img.onload=img.onerror=()=>URL.revokeObjectURL(uri)
  img.src=uri
 }catch{img.alt='Image unavailable'}
}
function connectKit(){
 modal('Use in NamiCut',`<div class="sheet"><p>In NamiCut open Edit → Graphics → My Library → Connect folder. Paste this folder path once.</p>
 <code class="file">${e(d.libraryPath)}</code>${btn('copyPath','Copy folder path','','primary')}
 <p>Choose your Brand Kit under Instructions or ask the agent to use it. Select Face references separately for a face concept. Older projects keep their saved copy until you refresh it.</p></div>`)
}
let reviewId=''
const myReviews=()=>(d.reviews||[]).filter(r=>r.channel===d.profile.channel)
const selectedReview=()=>find(myReviews(),reviewId)||myReviews()[0]
const reviewDate=s=>new Date(s+'T00:00:00').toLocaleDateString('en-GB',{month:'short',day:'numeric',year:'numeric'})
const signed=n=>n===0?'No change':(n>0?'+':'')+num(n)
function reviewHelp(){
 const r=selectedReview()
 const prompt=r?'Update my '+(r.format==='short'?'Shorts':'long-form')+' channel review. What changed and what should I try next?':'Review my YouTube channel. What’s working and what should I try next?'
 modal('Review in chat',`<div class="stack"><p>Send this to your agent in the Creator OS folder.</p>
 <strong id="reviewPrompt">${e(prompt)}</strong>${btn('copyReview','Copy prompt','','primary')}
 <small>Public counts are enough to start. For first-week comparisons, share a YouTube Analytics export with daily views. Semrush can check Google demand after you approve a search.</small></div>`)
}
function channelReview(){
 const records=myReviews(),r=selectedReview()
 if(!r)return `<div class="kitHead reviewEmpty"><div><h2>Channel review</h2><p>${d.profile.channel?'See which uploads stand out and what to try next.':'Add your YouTube channel link to start tracking performance.'}</p></div>
 ${d.profile.channel?btn('reviewHelp','Review in chat'):btn('profile','Add channel')}</div>`
 const format=x=>x.format==='short'?'Shorts':'Long videos'
 const label=x=>reviewDate(x.date)+' · '+format(x)
 const delta=v=>v==null||(v===0&&r.rounded)?'':`<small class="${v>0?'gain':''}">${signed(v)}</small>`
 const stats=[['Subscribers',r.subscribers,r.subscribersChange],['Channel views',r.totalViews,r.totalViewsChange]]
 const ranked=r.videos.filter(v=>v.multiple!=null).sort((a,b)=>b.multiple-a.multiple)
 const showWeek=ranked.length>0
 const main=showWeek?ranked:[...r.videos].sort((a,b)=>(b.change??-Infinity)-(a.change??-Infinity))
 const visible=main.slice(0,3)
 const extra=r.videos.filter(v=>!visible.includes(v))
 const row=v=>{
  const id=/^https:\/\/youtu\.be\/([a-zA-Z0-9_-]{11})$/.exec(v.url)?.[1]
  if(!id)return '<span>'+e(v.title)+'</span>'
  const caption=showWeek&&v.first7!=null?num(v.first7)+' first-week views':num(v.views)+' total views'
  return `<a class="uploadRow" href="${e(safeURL(v.url))}" target="_blank" rel="noopener noreferrer">
   <span class="photo">${yt}<img loading="lazy" src="https://i.ytimg.com/vi/${e(id)}/mqdefault.jpg" alt=""></span>
   <span><strong>${e(v.title)}</strong><small>${caption}${v.baseline?' · median '+num(v.baseline):' · '+reviewDate(v.published)}</small></span>
   ${v.multiple!=null?`<b class="${v.multiple>1?'gain':''}">${num(v.multiple)}×</b>`:!showWeek?delta(v.change):''}</a>`
 }
 const q=r.search
 return `<section class="kit reviewBox">
  <div class="kitHead"><h2>Channel review</h2><div class="reviewActions">
   ${records.length>1?menu('Review history','reviewHistory',records.map(x=>[x.id,label(x)]),r.id):`<small>${label(r)}</small>`}
   ${btn('reviewHelp','Update in chat')}</div></div>
  <div class="reviewStats">${stats.filter(([,v])=>v!=null).map(([title,value,change])=>`<div><small>${title}</small><strong>${num(value)}</strong>${delta(change)}</div>`).join('')}
   <div class="reviewSource"><small>${e(r.source)}${r.rounded?' · some counts rounded':''}</small>${r.since?'Changes since '+reviewDate(r.since):'First snapshot'}</div></div>
  <div class="reviewCols">
   <div><h3>${showWeek?'First week vs. previous five':r.videos.some(v=>v.change!=null)?'Views gained since last review':'Recent uploads'}</h3>
   ${visible.map(row).join('')}
   ${extra.length?`<details><summary>See all ${r.videos.length} uploads</summary>${extra.map(row).join('')}</details>`:''}</div>
   <div class="reviewAdvice"><h3>What stands out</h3><p>${e(r.finding)}</p>
    ${q?`<div class="reviewSearch">${sem}<div><strong>${e(q.term)}${q.volume==null?'':' · '+num(q.volume)+'/mo'}</strong><small>Semrush · ${e(q.market)} Google searches · saved ${reviewDate(q.date)}</small></div></div>`:''}
    <h3>Try next</h3><p>${e(r.next)}</p>
    ${btn('exploreReview','Explore this idea '+ic('arrow'))}</div>
  </div>
  <details class="reviewNotes"><summary>Sources and calculations</summary>
   <p>${e(r.note)}</p><p>Channel totals include all formats. Changes compare saved counts against the previous review of this format. A rounded count can hide small changes. A new upload has no previous count.</p>
   ${showWeek?'<p>Each multiple divides the first seven reporting days of views by the median for the five preceding uploads of the same format. Videos without five complete comparisons stay unranked.</p>':'<p>First-week comparisons need seven daily counts per upload or a first-week total, plus the same data for five previous uploads.</p>'}
  </details>
 </section>`
}

function brand(){
 const k=d.kit
 const tile=(action,icon,name,line)=>`<button class="kitTile" aria-label="${name}" data-action="${action}">${ic(icon)}<span><strong>${name}</strong><small>${e(line)}</small></span>${ic('next')}</button>`
 const refs=k.assets.map(a=>`<div class="refTile"><img alt="${e(a.label)}" data-ref="${e(a.id)}"><div><small>${e(a.group)}</small><strong>${e(a.label)}</strong></div><button aria-label="Remove ${e(a.label)}" data-action="forget" data-id="${e(a.id)}">${ic('close')}</button></div>`).join('')
 return `<div class="head"><h1>My brand</h1>${btn('profile','Edit profile')}</div>
 ${channelReview()}
 <div class="kit">
 <div class="kitHead"><h2>Brand Kit</h2>${btn('library',mark+'Use in NamiCut','','alt')}</div>
 <div class="kitOptions">${tile('copy','edit','Descriptions & links',k.links?k.links.split('\n').filter(Boolean).length+' saved link'+(k.links.includes('\n')?'s':''):'Writing style, links and calls to action')}${tile('design','film','Thumbnail style',k.mode+(k.generator?' · '+k.generator:''))}</div>
 <div class="kitHead"><h3>Reference images</h3>${btn('addImage',ic('add')+'Add image','','alt')}</div>
 ${refs?'<div class="refGallery">'+refs+'</div>':'<button data-action="addImage" class="emptyRefs">'+ic('files')+'<span>Choose photos, logos or thumbnails to reuse</span></button>'}
 </div><div class="kitHead"><h2>Channel profile</h2></div>
 <div class="grid">${[...fields,...writingFields,['goal','Default goal']].filter(([k])=>d.profile[k]).map(([k,n])=>`<div class="card pad inside"><h3>${n}</h3><p>${e(d.profile[k])}</p></div>`).join('')}</div>`
}
function newRun(seed){
 const last=[...d.requests].reverse().find(r=>r.kind==='research'&&r.state==='complete')
 const previous=d.topics.find(t=>t.id===last?.topic)
 const mode=seed?.mode||(seed?'explore':'discover')
 const provider=seed&&['Semrush','Public web'].includes(seed.source)?seed.source:last?.provider||'Public web'
 const option=(value,label,help)=>`<label><input type="radio" name="mode" value="${value}" ${mode===value?'checked':''}><strong>${label}</strong><small>${help}</small></label>`
 form('New research',`<div class="modes" role="radiogroup" aria-label="Research mode">
 ${option('discover','Discover','Find ideas across my channel')}
 ${option('explore','Explore','Check a topic I have in mind')}</div>
 <p id="modeHint"></p><div class="focusFields">${field('question','Topic or question',mode==='explore'?seed.question:'',2)}${field('name','Short name (optional)',mode==='explore'?seed.name:'',0,true)}</div>`+
 goalField(seed?.goal||d.profile.goal)+`<div class="runFields">${field('market','Country',seed?.market||previous?.market||'US')}
 <label>Research source${menu('Research source','provider',[['Public web','Public web'],['Semrush','Semrush']],provider)}</label></div>
 <small id="providerHint"></small>`,
 'Save research request',f=>run('research','',f,()=>{view=0;tab=0}))
 const sheet=dlg.querySelector('form')
 function sync(){
  const broad=sheet.elements.mode.value==='discover'
  sheet.querySelector('.focusFields').hidden=broad
  for(const input of sheet.querySelectorAll('.focusFields input,.focusFields textarea'))input.disabled=broad
  el('providerHint').textContent=sheet.elements.provider.value==='Semrush'?'Compare public YouTube uploads first. Review the Semrush searches and cost in chat.':'Compare public YouTube uploads and web sources. Ask your agent in chat to start.'
  el('modeHint').textContent=broad?'Use my audience, offer and past videos to find fresh topics.':'Compare angles for this topic with what people search for.'
 }
 sheet.onchange=sync
 sync()
}
function edit(x){
 form(x?'Edit idea':'Add my own idea',field('title','Working title',x?.title)+field('demo','What will you demonstrate?',x?.demo,3)+field('angle','Format',x?.angle||'Tutorial')+goalField(x?.goal||topic()?.goal||d.profile.goal)+field('fit','How does it fit your business?',x?.fit,2,true)+field('note','Notes for the script',x?.note,2,true),'Save idea',f=>run(x?'update':'add',x?.id||topic()?.id||'',f,()=>{view=0;tab=0}))
}
function discover(){
 const t=topic(),x=idea(), prev=d.projects.find(p=>p.stage!=='Published')
 const head=`<div class="head"><h1 class="headline">Discover</h1><div class="controls">${t?menu('Research topic','topic',d.topics.map((r,i)=>[r.id,`${r.name} · #${d.topics.length-i}`]),t.id,'history'):''}${btn('research',ic('add')+'New research','','primary')}</div></div>`
 if(!t)return head+`<div class="card empty"><h2>What should you film next?</h2><p>Ask “Find my next video idea” in chat, or choose New research to explore a topic. Your agent will use your saved audience and goals.</p><div class="actions">${btn('add','Add my own idea')}${btn('tools',sem+'Semrush setup',1)}</div></div>`
 const items=d.ideas.filter(a=>a.topic===t.id&&!a.dismissed)
 const status=t.state==='pending'?`<div class="info"><h3>Waiting for your agent</h3><p>In Antigravity, ask “Start my selected ${t.mode==='discover'?'discovery':'topic'} request with ${e(t.source)}.”</p><div class="actions">${btn('inbox','See request')}${t.source==='Semrush'?btn('tools','Semrush setup',1):''}</div></div>`:''
 return head+`<div class="heroTitle"><h2>${e(t.question)}</h2><small>${e([t.mode==='discover'?'Discover':t.mode==='explore'?'Explore':'',t.goal,t.source,t.market,t.date||t.note].filter(Boolean).join(' · '))}</small></div>
 ${prev&&prev.idea!==x?.id?`<div class="altline note" style="margin-bottom:15px"><span>Continue · ${e(prev.title)}</span>${btn('resume','View project',prev.id,'bare')}</div>`:''}
 <div class="mainCols"><div class="stack">${status}${items.map((a,i)=>btn('select',`<span class="between"><span class="tag">${i===0&&t.state!=='pending'&&t.source!=='My notes'?'Top pick · ':''}${e(a.angle)}</span>${a.saved?ic('save'):e(a.goal)}</span><h2>${e(a.title)}</h2><p>${e(a.demo)}</p>${signal(t,a)}`,a.id,'angle card '+(a===x?'active':''))).join('')||(!status?'<p>No active ideas for this run.</p>':'')}
 <div class="actions">${btn('add',ic('add')+'Add idea','','bare')}${!status?btn('again','Research again','','bare'):''}</div></div>
 <div class="stack"><article class="card"><div class="tabs">${['Why this idea','Market','YouTube'].map((label,i)=>btn('tab',(i===1&&t.source==='Semrush'?sem:i===2?yt:'')+label,i,i===tab?'on':'')).join('')}</div>
 <div class="pad stack wrap">${[reason,market,youtube][tab](t,x)}</div></article>
 ${x?`<div class="card pad inside"><div class="altline">${btn('save',ic(x.saved?'check':'save')+(x.saved?'Saved':'Save'),x.id,'bare')}${btn('edit','Edit',x.id,'bare')}${btn('refine','Refine',x.id,'bare')}${btn('dismiss','Dismiss',x.id,'bare')}</div>${project(x)?projectRow(project(x)):btn('pick',mark+'Choose for script '+ic('arrow'),x.id,'primary')}</div>`:''}</div></div>`
}
const num=v=>v==null?'—':e(v.toLocaleString('en-US'))
function evidenceFor(t,x){
 return [...t.keywords,...t.videos,...t.pages].filter(s=>x.sources.includes(s.id))
}
function signal(t,x){
 const refs=evidenceFor(t,x)
 const videos=refs.filter(r=>r.videoUrl||r.author)
 const best=videos.filter(v=>v.multiple!=null).sort((a,b)=>b.multiple-a.multiple)[0]
 const term=refs.find(r=>r.term&&r.volume!=null)
 if(!term&&!videos.length)return ''
 return `<span class="signals">${term?`<span>${e(term.term)} · ${num(term.volume)} Google searches/mo</span>`:''}${videos.length?`<span>${yt} ${best?`≈${num(best.multiple)}× · ${e(best.author)}`:`${videos.length} reference${videos.length>1?'s':''}`}</span>`:''}</span>`
}
function attribution(r){
 return [r.source,r.query&&`Google${r.rank?' #'+r.rank:''} for “${r.query}”`].filter(Boolean).join(' · ')
}
function reason(t,x){
 if(!x)return `<p>${e(t.take||'Your sources and recommendations will appear here.')}</p>`
 const refs=evidenceFor(t,x)
 return `<div class="inside"><h3>Why this idea</h3><p>${e(x.why||x.note||x.demo)}</p></div>`+
 (x.fit?`<div class="inside"><h3>How it fits your business</h3><p>${e(x.fit)}</p></div>`:'')+
 (refs.length?`<div class="inside"><h3>Selected evidence</h3>${refs.map(r=>r.term?`<div class="altline">${e(r.term)}<span class="stat">${r.volume==null?'—':num(r.volume)+' Google searches/mo'}</span></div>`:r.videoUrl||r.author?video(r):pageLink(r)).join('')}</div>`:'<p>Choose sources in Market or YouTube to include them in the brief.</p>')+
 (x.note&&x.why?`<p>${e(x.note)}</p>`:'')+
 (t.take?`<div class="note"><h3>What we learned</h3><p>${e(t.take)}</p></div>`:'')
}
function sourceButton(x,s,title){
 if(!x)return e(title)
 const on=x.sources.includes(s.id)
 return btn('source',`<span class="check">${on?ic('check'):''}</span><span>${e(title)}</span>`,s.id,'term '+(on?'active':''))
}
function pageLink(r){
 return '<div>'+(/^https:\/\//.test(r.url)?link(r.url,r.title):e(r.title))+(attribution(r)?`<small class="origin">${e(attribution(r))}</small>`:'')+'</div>'
}
function market(t,x){
 return `<div class="inside"><h3>${e(t.source)} · ${e(t.market)}</h3><p>${e(t.take||t.note)}</p></div>`+
 (t.keywords.length?`<div><small>Monthly Google searches · ${e(t.note)}</small><div class="tbl cols"><span>Keyword</span><span>Volume</span><span class="kd">KD</span><span>CPC</span></div>${t.keywords.map(k=>`<div class="tbl">${sourceButton(x,k,k.term)}<span>${num(k.volume)}</span><span class="kd">${num(k.kd)}</span><span>${num(k.cpc)}</span></div>${k.note||k.source&&k.source!==t.source?`<small class="origin">${e([k.source,k.note].filter(Boolean).join(' · '))}</small>`:''}`).join('')}</div>`:'<small>No search metrics saved.</small>')+
 t.pages.map(s=>`<div class="divider">${pageLink(s)}<p>${e(s.note)}</p>${sourceButton(x,s,'Use this source')}</div>`).join('')
}
function video(r){
 const code=/^https:\/\/(?:youtu\.be\/|(?:www\.)?youtube\.com\/watch\?v=)([\w-]{11})/.exec(r.videoUrl||r.url)?.[1]
 return (code?`<a class="ref" href="https://youtu.be/${code}" target="_blank" rel="noopener noreferrer"><span class="photo">${yt}<img loading="lazy" src="https://i.ytimg.com/vi/${code}/mqdefault.jpg" alt=""></span>`:'<div>')+
 `<div><strong>${e(r.title)}</strong><small>${[e(r.author||''),e(r.age||''),r.views==null?'Views unavailable':num(r.views)+' views'+(r.viewsSource?' via '+e(r.viewsSource):'')].filter(Boolean).join(' · ')}</small>${attribution(r)?`<small class="origin">${e(attribution(r))}</small>`:''}</div>`+(code?'</a>':'</div>')+
 (r.multiple!=null?`<details><summary>≈${num(r.multiple)}× channel median</summary><small>${e(r.baseline)}</small><p>${r.comparableViews.length} prior uploads · ${r.comparableViews.map(num).join(', ')} views</p></details>`:'')
}
function youtube(t,x){
 const rows=[...t.videos,...t.pages.filter(p=>p.videoUrl)]
 return rows.map(r=>`<div class="inside divider">${video(r)}<p>${e(r.note)}</p>${sourceButton(x,r,'Use this reference')}</div>`).join('')||'<p>No YouTube links in these results. You can still compare search demand in Market or give your agent a video URL.</p>'
}
function pick(x){
 form('Choose for script',`<h3>${e(x.title)}</h3><p>${e(x.demo)}</p>`+field('direction','What should the script include?',x.note,3,true)+'<p>Save the brief, then ask in chat for two openings or a full draft.</p>','Save project brief',data=>run('choose',x.id,data))
}
function projectRow(p){
 const next={
 'Brief saved':p.opening?'Ask your agent “Use my opening and draft this on a new NamiCut Page.”':'Ask your agent “Show me two openings in my voice.”',
 'Linked':'Ask the agent to finish writing and check the Page in the linked project.',
 'Script on Page':'Open the project in NamiCut. Review Page, then record or import footage.',
 'Export ready':'Add any sponsor or freebie details, then ask your agent “Prepare this for YouTube.”',
 'Published':''
 }
 return `<div class="info inside"><strong class="label">${e(p.stage)}</strong><p>${e(next[p.stage])}</p><div class="actions">${btn('brief','View brief',p.id)+btn('campaign','Video details',p.id)}${p.url?link(p.url,'Watch video'):btn('tools','NamiCut setup',2)}</div></div>`
}
function bank(){
 const buckets=['Saved','All ideas','In production','Published','Dismissed']
 const projects=d.projects.filter(p=>filter==='Published'?p.stage==='Published':p.stage!=='Published')
 const ideas=d.ideas.filter(x=>filter==='Dismissed'?x.dismissed:!x.dismissed&&(filter==='All ideas'||x.saved))
 const rows=['Published','In production'].includes(filter)?projects.map(p=>`<div class="card pad stack"><h2>${e(p.title)}</h2>${projectRow(p)}${btn('resume','View in Discover',p.id,'bare')}</div>`):ideas.map(x=>`<div class="card pad stack"><small>${e(find(d.topics,x.topic)?.name)} · ${e(x.angle)}</small><h2>${e(x.title)}</h2><p>${e(x.demo)}</p><div class="actions">${x.dismissed?btn('dismiss','Restore',x.id):btn('select','View research',x.id)+btn('save',x.saved?'Unsave':'Save',x.id,'bare')}</div></div>`)
 return `<div class="head"><h1>My ideas</h1>${btn('add',ic('add')+'Add idea','','primary')}</div>
 <div class="actions">${buckets.map(b=>btn('filter',b,b,b===filter?'alt':'bare')).join('')}</div><div class="grid bar">${rows.join('')||'<p>No items here yet.</p>'}</div>`
}
function brief(p){
 modal('Project brief',`<div class="inside wrap"><h2>${e(p.title)}</h2><p>${e(p.demo)}</p><p>${e(p.direction)}</p>${p.fit?`<p>${e(p.fit)}</p>`:''}<small>${e([p.source,p.market,p.date].join(' · '))}</small>
 ${p.opening?`<div class="divider inside"><h3>Chosen opening</h3><p>${e(p.opening)}</p></div>`:''}
 <div class="divider inside"><h3>Selected evidence</h3>${p.evidence.map(s=>s.term?`<p>${e(s.term)} · ${num(s.volume)}</p>`:pageLink(s)).join('')||'<p>Personal idea</p>'}</div>
 <p>${e(p.stage)}${p.editorId?' · '+e(p.editorId):''}</p>
 <div class="actions">${btn('download','Download brief',p.id)}${p.url?link(p.url,'Watch on YouTube'):btn('published','Add YouTube link',p.id)}</div>${btn('tools','How to connect NamiCut',2,'bare')}</div>`)
}
function download(p){
 let a=document.createElement('a')
 const lines=[p.title,p.demo,p.why,p.fit,p.direction,p.opening,p.goal,p.profile.audience,p.profile.offer,p.profile.voice,p.profile.hooks,p.profile.scriptPreferences,p.profile.voiceSources,p.profile.proof,p.profile.style,p.source+' · '+p.market+' · '+p.date,...p.evidence.map(s=>[s.term||s.title,s.url??s.volume??'—',attribution(s),s.views!=null?s.views+' views via '+(s.viewsSource||'YouTube'):'',s.note].filter(v=>v!==''&&v!=null).join(' · '))]
 a.href=URL.createObjectURL(new Blob([lines.filter(Boolean).join('\n\n')],{type:'text/plain'}))
 a.download='video-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function inbox(){
 modal('Agent requests','<p>In chat, ask your agent to read the request you want to work on.</p>'+list().map(r=>`<section><h3>${e(r.kind)}</h3><p>${e(r.prompt)}</p>${r.kind==='script'?btn('resume','Resume',r.project):btn('cancel','Cancel request',r.id)}</section>`).join('')+(!list().length?'<section>No pending requests.</section>':''))
}
function gotoDiscover(){view=0;tab=0;scrollTo(0,0)}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-action]')
 if(!b||busy)return
 const {action:a,id}=b.dataset
 const p=find(d.projects,id),x=find(d.ideas,id)
 switch(a){
 case 'nav':if(!d.profile.name&&id!=='0')return profile();view=+id;tab=0;scrollTo(0,0);return render()
 case 'close':return dlg.close()
 case 'tools':return tools(+id)
 case 'help':return help()
 case 'inbox':return inbox()
 case 'reviewHelp':return reviewHelp()
 case 'copyReview':return navigator.clipboard.writeText(el('reviewPrompt').textContent).then(()=>b.textContent='Copied').catch(()=>b.textContent='Select and copy the text above')
 case 'exploreReview':return newRun({question:selectedReview().next,name:''})
 case 'profile':return profile()
 case 'copy':case 'design':case 'campaign':return kitForm(a,p)
 case 'library':return run('library','',{},connectKit)
 case 'copyPath':return navigator.clipboard.writeText(d.libraryPath).then(()=>b.textContent='Copied').catch(()=>b.textContent='Select and copy the path above')
 case 'addImage':return addImage()
 case 'forget':return form('Remove reference?',`<p>Remove ${e(find(d.kit.assets,id).label)} from this kit? Existing NamiCut project copies will stay in place.</p>`,'Remove from kit',()=>run(a,id))
 case 'research':return newRun()
 case 'again':return newRun(topic())
 case 'add':return edit()
 case 'edit':return edit(x)
 case 'pick':return pick(x)
 case 'tab':tab=+id;return render()
 case 'filter':filter=id;return render()
 case 'brief':return brief(p)
 case 'download':return download(p)
 case 'published':return form('Published video',field('url','YouTube URL'),'Save link',f=>run(a,id,f))
 case 'select':case 'resume':return run(a,id,{},()=>{if(view!==0)gotoDiscover();else tab=0})
 case 'refine':return form('Refine with your agent',`<h3>${e(x.title)}</h3>`+field('prompt','What should change?','',3)+'<p>Ask Antigravity to use your saved feedback.</p>','Save feedback',f=>run(a,id,f,()=>msg('Feedback saved. Ask your agent to refine this idea.')))
 case 'source':return run(a,idea().id,{source:id})
 case 'dismiss':case 'save':case 'cancel':return run(a,id)
 }
})
document.addEventListener('change',ev=>{if(ev.target.name==='reviewHistory'){reviewId=ev.target.value;render()}else if(ev.target.name==='topic')run('select',ev.target.value,{},gotoDiscover)})
document.addEventListener('error',ev=>{if(ev.target.matches?.('.photo img'))ev.target.hidden=true},true)
function guideLink(){
 if(!d)return
 if(location.hash==='#brand'&&d.profile.name){view=2;render()}
 else if(location.hash==='#setup')help()
 else if(location.hash==='#namicut')tools(2)
 else if(location.hash==='#semrush')tools(1)
}
window.addEventListener('hashchange',()=>{readLaunchKey();guideLink()})
dlg.addEventListener('close',()=>{if(location.hash)history.replaceState(null,'',location.pathname)})
async function refresh(){
 if(busy||dlg.open||document.activeElement?.tagName==='SELECT')return
 try{
  const next=await api()
  if(!busy&&!dlg.open&&(!d||next.revision>d.revision)){
   const first=!d
   if(!first&&next.selected.topic!==d.selected.topic)gotoDiscover()
   if(next.reviews?.[0]?.id!==d?.reviews?.[0]?.id)reviewId=''
   d=next;render()
   if(first)guideLink()
  }
 }catch{if(d)msg('Reopen the board from your agent.')}
}
if(location.protocol!=='file:'){refresh();setInterval(refresh,1500);window.addEventListener('focus',refresh)}
