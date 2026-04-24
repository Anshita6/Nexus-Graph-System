const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const USER_DATA = {
    user_id: "anshita_tripathi_24062005", 
    email_id: "at6699@srmist.edu.in", 
    college_roll_number: "RA2311003040078" 
}; 
function processGraph(allNodes, adj, hasParent) {
    let hierarchies = [];
    let total_trees = 0;
    let total_cycles = 0;
    let max_depth = -1;
    let largest_root = "";
    let globalVisited = new Set();

    function getTree(node, localVisited, depthObj) {
        if (localVisited.has(node)) return { cycle: true };
        localVisited.add(node);
        globalVisited.add(node);
        depthObj.current++;
        
        let tree = {};
        let children = adj[node] || [];
        for (let child of children) {
            let res = getTree(child, new Set(localVisited), depthObj);
            if (res.cycle) return { cycle: true };
            tree[child] = res.tree;
        }
        return { tree, cycle: false };
    }
    let roots = [...allNodes].filter(node => !hasParent.has(node)).sort();
    
    // 2. Process standard trees
    roots.forEach(root => {
        let depthObj = { current: 0 };
        let result = getTree(root, new Set(), depthObj);
        if (result.cycle) {
            total_cycles++;
            hierarchies.push({ root, tree: {}, has_cycle: true });
        } else {
            total_trees++;
            hierarchies.push({ root, tree: { [root]: result.tree }, depth: depthObj.current });
            if (depthObj.current > max_depth || (depthObj.current === max_depth && (largest_root === "" || root < largest_root))) {
                max_depth = depthObj.current;
                largest_root = root;
            }
        }
    });
    let remainingNodes = [...allNodes].filter(node => !globalVisited.has(node)).sort();
    while (remainingNodes.length > 0) {
        let root = remainingNodes[0]; 
        total_cycles++;
        hierarchies.push({ root, tree: {}, has_cycle: true });
        
        // Mark this cycle as visited so we don't pick it again
        let stack = [root];
        while(stack.length > 0) {
            let n = stack.pop();
            if (globalVisited.has(n)) continue;
            globalVisited.add(n);
            if (adj[n]) stack.push(...adj[n]);
        }
        remainingNodes = remainingNodes.filter(node => !globalVisited.has(node)).sort();
    }

    return { hierarchies, total_trees, total_cycles, largest_root };
}
app.post('/bfhl', (req, res) => {
    const { data } = req.body;
    if (!Array.isArray(data)) return res.status(400).json({ error: "Invalid input" });

    let invalid_entries = [], duplicate_edges = [], seen_edges = new Set(), 
        adj = {}, all_nodes = new Set(), has_parent = new Set();

    data.forEach(entry => {
        let trimmed = entry.toString().trim();
        let match = trimmed.match(/^([A-Z])->([A-Z])$/);
        
        if (!match || match[1] === match[2]) { 
            invalid_entries.push(trimmed); 
            return; 
        }
        if (seen_edges.has(trimmed)) { 
            if (!duplicate_edges.includes(trimmed)) duplicate_edges.push(trimmed); 
            return; 
        }
        
        let [p, c] = [match[1], match[2]];
        if (has_parent.has(c)) return; // First parent wins

        seen_edges.add(trimmed);
        has_parent.add(c);
        all_nodes.add(p); 
        all_nodes.add(c);
        if (!adj[p]) adj[p] = [];
        adj[p].push(c);
    });

    const result = processGraph(all_nodes, adj, has_parent);

    res.json({ 
        ...USER_DATA, 
        hierarchies: result.hierarchies, 
        invalid_entries, 
        duplicate_edges, 
        summary: { 
            total_trees: result.total_trees, 
            total_cycles: result.total_cycles, 
            largest_tree_root: result.largest_root 
        } 
    });
});

app.listen(5000, () => console.log(`Backend running on port 5000`));