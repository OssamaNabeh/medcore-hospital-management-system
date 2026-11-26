#ifndef TCC_H
#define TCC_H

#include "Intersection.h"
#include "LinkedQueue.h"
#include "PriorityLinkedQueue.h"
#include "Vehicle.h"

class TrafficControlCenter {
public:
    Intersection* intersections[2];
    LinkedQueue<Vehicle*> completedVehicles;
    LinkedQueue<Vehicle*> canceledVehicles;

    TrafficControlCenter() {
        intersections[0] = new Intersection(0);
        intersections[1] = new Intersection(1);
    }

    ~TrafficControlCenter() {
        for (int i = 0; i < 2; i++) delete intersections[i];
    }

    bool allEmpty() {
        for (int i = 0; i < 2; i++)
            if (!intersections[i]->allEmpty()) return false;
        return true;
    }
};

#endif
#pragma once
