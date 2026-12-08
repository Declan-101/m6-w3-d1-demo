import {useState} from 'react';
import Tree from './tree/Tree';
import data from './tree/data';
export default function TreeDemo(){const [treeData]=useState(()=>JSON.parse(JSON.stringify(data)));return <><h2>Collapsible tree</h2><p>Click the root circle to open the tree, then click a branch to expand or collapse it.</p><div className="tree-scroll"><Tree data={treeData} width={800} height={500}/></div><p className="explain">Original ww0xkyqonk starter: VX lays out the hierarchy, and react-move animates nodes and links. Try vertical orientation and the different link styles.</p></>;}
