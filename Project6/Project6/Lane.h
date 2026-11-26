#ifndef LANE_H
#define LANE_H

#include <iostream>
#include "LinkedQueue.h"
#include "PriorityLinkedQueue.h"
#include "Vehicle.h"
using namespace std;

class Lane {
public:
    int laneID;
    PriorityLinkedQueue<Vehicle*> ev;
    LinkedQueue<Vehicle*> pt;
    LinkedQueue<Vehicle*> nc;
    LinkedQueue<Vehicle*> fv;

    Lane(int id) : laneID(id) {}

    bool allEmpty() {
        return ev.isEmpty() && pt.isEmpty() && nc.isEmpty() && fv.isEmpty();
    }

    void printLane() {
        cout << "EV: "; ev.printQueue();
        cout << " | PT: "; pt.printQueue();
        cout << " | NC: "; nc.printQueue();
        cout << " | FV: "; fv.printQueue();
    }
};
#endif
#pragma once
