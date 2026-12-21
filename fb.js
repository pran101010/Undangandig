window.FB={ok:false,init(c){if(this.ok)return true;if(!c||!c.apiKey||!c.projectId||typeof firebase==='undefined')return false;firebase.initializeApp(c);this.db=firebase.firestore();if(firebase.auth)this.auth=firebase.auth();return this.ok=true}};
FB.init((window.CONFIG||{}).firebase);
