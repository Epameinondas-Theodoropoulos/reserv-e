import { Component, Input, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ModalController } from "@ionic/angular";

import { Item } from "../shared/models/item.model";
import { ItemsService } from "../shared/services/items.service";

@Component({
  selector: "app-details",
  templateUrl: "./details.page.html",
  styleUrls: ["./details.page.scss"]
})
export class DetailsPage implements OnInit {
  public item: Item;

  @Input() itemId: number;

  constructor(
    private route: ActivatedRoute,
    private itemsService: ItemsService,
    private modalController: ModalController
  ) {}

  ngOnInit() {
    // "id" is the name of the parameter in the
    // app-routing.module.ts file:
    // ==> path: "details/:id",
    const itemId = +this.route.snapshot.params.id;
    // debugger;
    this.item = this.itemsService.getItem(itemId);
  }  
  
  close() {
    this.modalController.dismiss();
  }
}
