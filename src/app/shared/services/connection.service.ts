import { Injectable } from "@angular/core";
import { Network } from "@ionic-native/network/ngx";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";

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
            // debugger;
            this._connectivity.next(false);
        });
    }

    connectSub() {
        // watch network for a connection
        let connectSubscription = this.network.onConnect().subscribe(() => {
            console.log('network connected!');
            // debugger;
            if (this.network.type === 'wifi') {
                console.log('we got a wifi connection, woohoo!');
            }

            this._connectivity.next(true);

            // We just got a connection but we need to wait briefly
            // before we determine the connection type. Might need to wait.
            // prior to doing any api requests as well.
            // setTimeout(() => {
        
            //     debugger;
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