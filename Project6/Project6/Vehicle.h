#ifndef VEHICLE_H
#define VEHICLE_H

class Vehicle {
public:
    int ID;
    int arrivalTime;
    int intersectionID;
    int laneID;
    int crossingTime;
    char type; // 'E', 'P', 'N', 'F'

    Vehicle(int id, int at, int inter, int lane, int ct, char t)
        : ID(id), arrivalTime(at), intersectionID(inter),
        laneID(lane), crossingTime(ct), type(t) {
    }
};

#endif
#pragma once
