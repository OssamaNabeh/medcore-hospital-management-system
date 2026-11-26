#ifndef EVENT_H
#define EVENT_H

class Event {
public:
    int time;
    char type;
    int vehicleID;

    Event(int t, char tp, int vid) : time(t), type(tp), vehicleID(vid) {}
    Event() : time(0), type('A'), vehicleID(-1) {}
};

#endif
#pragma once
