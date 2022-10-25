import { Injectable } from '@angular/core';
import { Network, Connection } from '@ionic-native/network/ngx';
import { BehaviorSubject, Observable, of, Subject } from 'rxjs';

@Injectable({providedIn: 'root'})
export class ConnectionService {

    private _connectivity = new Subject();

    constructor(
        private network: Network
    ) {}

    startConnectionDetection() {
        this.disconnectSub();
        this.connectSub();
    }

    disconnectSub() {
        // watch network for a disconnection
        let disconnectSubscription = this.network.onDisconnect().subscribe(() => {
            console.log('network was disconnected :-(');
            // 
            this._connectivity.next(false);
        });
    }

    connectSub() {
        // watch network for a connection
        let connectSubscription = this.network.onConnect().subscribe(() => {
            console.log('network connected!: ', this.network.type);
            // 
            if (this.network.type === Connection.WIFI) {
                console.log('we got a wifi connection, woohoo!');
            } else if(this.network.type === Connection.CELL) {
                console.log('we got a data connection, woohoo!');
            } else if(this.network.type === Connection.CELL_2G) {
                console.log('we got a data 2G connection, woohoo!');
            } else if(this.network.type === Connection.CELL_3G) {
                console.log('we got a data 3G connection, woohoo!');
            } else if(this.network.type === Connection.CELL_4G) {
                console.log('we got a data 4G connection, woohoo!');
            }

            this._connectivity.next(true);

            // We just got a connection but we need to wait briefly
            // before we determine the connection type. Might need to wait.
            // prior to doing any api requests as well.
            // setTimeout(() => {
        
            //     
            // }, 3000);
        });
    }

    get connectivityObs(): Observable<any> {
        return this._connectivity.asObservable();
    }

    isConnected(): boolean {
        let conntype = this.network.type;
        return conntype && conntype !== 'unknown' && conntype !== 'none';
      }

}