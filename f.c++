// //     BFS(i)
// //     #include <iostream>
// // #include <vector>
// // #include <queue>
// // using namespace std;

// // void BFS(int start, vector<vector<int>>& adj, vector<bool>& visited) {
// //     queue<int> q;
// //     q.push(start);
// //     visited[start] = true;

// //     while (!q.empty()) {
// //         int node = q.front();
// //         q.pop();
// //         cout << node << " ";

// //         for (int neighbor : adj[node]) {
// //             if (!visited[neighbor]) {
// //                 visited[neighbor] = true;
// //                 q.push(neighbor);
// //             }
// //         }
// //     }
// // }

// // int main() {
// //     cout << "Name: Palak Dutta" << endl;
// //     cout << "Roll No: 24640" << endl;

// //     int V, E;
// //     cout << "Enter number of vertices and edges: ";
// //     cin >> V >> E;

// //     vector<vector<int>> adj(V);

// //     cout << "Enter edges:\n";
// //     for (int i = 0; i < E; i++) {
// //         int u, v;
// //         cin >> u >> v;
// //         adj[u].push_back(v);
// //         adj[v].push_back(u); // undirected graph
// //     }

// //     vector<bool> visited(V, false);
// //     int components = 0;

// //     for (int i = 0; i < V; i++) {
// //         if (!visited[i]) {
// //             cout << "\nComponent " << components + 1 << ": ";
// //             BFS(i, adj, visited);
// //             components++;
// //         }
// //     }

// //     cout << "\nTotal Connected Components: " << components;

// //     return 0;
// // }
// // BFS(ii)
// #include <iostream>
// #include <vector>
// #include <queue>
// using namespace std;

// bool isBipartite(int V, vector<vector<int>>& adj) {
//     vector<int> color(V, -1);

//     for (int i = 0; i < V; i++) {
//         if (color[i] == -1) {
//             queue<int> q;
//             q.push(i);
//             color[i] = 0;

//             while (!q.empty()) {
//                 int node = q.front();
//                 q.pop();

//                 for (int neighbor : adj[node]) {
//                     if (color[neighbor] == -1) {
//                         color[neighbor] = 1 - color[node];
//                         q.push(neighbor);
//                     }
//                     else if (color[neighbor] == color[node]) {
//                         return false;
//                     }
//                 }
//             }
//         }
//     }
//     return true;
// }

// int main() {
//     cout << "Name: Palak Dutta" << endl;
//     cout << "Roll No: 24640" << endl;

//     int V, E;
//     cout << "Enter number of vertices and edges: ";
//     cin >> V >> E;

//     vector<vector<int>> adj(V);

//     cout << "Enter edges:\n";
//     for (int i = 0; i < E; i++) {
//         int u, v;
//         cin >> u >> v;
//         adj[u].push_back(v);
//         adj[v].push_back(u);
//     }

//     if (isBipartite(V, adj))
//         cout << "Graph is Bipartite";
//     else
//         cout << "Graph is NOT Bipartite";

//     return 0;
// }