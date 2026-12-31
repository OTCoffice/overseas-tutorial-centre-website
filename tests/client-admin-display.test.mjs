import {test} from 'node:test';
import assert from 'node:assert/strict';
import {adminText,adminItems,adminCaseView} from '../lib/client-admin-display.mjs';

test('older cases without optional fields remain safe across admin views without changing stored data',()=>{
 const record=Object.freeze({id:'legacy-case',clientId:'client-a',name:'Legacy',privateNotes:'keep private'});
 const view=adminCaseView(record);
 assert.equal(adminText(view.missing).trim(),'');
 for(const field of ['routes','docs','tasks','actions','logs'])assert.deepEqual(view[field],[]);
 assert.equal(view.clientId,'client-a');assert.equal(view.privateNotes,'keep private');
 assert.deepEqual(Object.keys(record),['id','clientId','name','privateNotes']);
});
test('incomplete nested documents and non-list values do not crash list rendering',()=>{
 const doc=Object.freeze({name:'Legacy document'});
 const view=adminCaseView({routes:null,tasks:{},actions:'invalid',logs:[null,{text:'Keep log'}],docs:[null,doc]});
 assert.deepEqual(view.routes,[]);assert.deepEqual(view.tasks,[]);assert.deepEqual(view.actions,[]);
 assert.equal(view.logs[0].text,'Keep log');assert.deepEqual(view.docs[0].versions,[]);
 assert.equal(doc.versions,undefined);assert.deepEqual(adminItems(null),[]);
 assert.equal(adminText(null),'');assert.equal(adminText(123),'');
});
test('valid missing-material text, ownership and nested values are preserved',()=>{
 const record={id:'case-a',clientId:'client-a',missing:'Transcript\nReference',status:'待客戶提供',routes:[{school:'A',shared:false}],docs:[{name:'D',shared:false,versions:[{text:'Private text'}]}]};
 const original=JSON.stringify(record),view=adminCaseView(record);
 assert.deepEqual(adminText(view.missing).split('\n'),['Transcript','Reference']);
 assert.equal(view.clientId,'client-a');assert.equal(view.routes[0].shared,false);
 assert.equal(view.docs[0].versions[0].text,'Private text');assert.equal(view.docs[0].shared,false);
 assert.equal(JSON.stringify(record),original);
});
