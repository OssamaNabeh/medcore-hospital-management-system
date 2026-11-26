#ifndef INTERSECTION_H
#define INTERSECTION_H

#include "Lane.h"
#include <iostream>
using namespace std;

class Intersection {
public:
    int ID;
    Lane* lanes[4];

    Intersection(int id) : ID(id) {
        for (int i = 0; i < 4; i++) lanes[i] = new Lane(i);
    }

    ~Intersection() {
        for (int i = 0; i < 4; i++) delete lanes[i];
    }

    bool allEmpty() {
        for (int i = 0; i < 4; i++) if (!lanes[i]->allEmpty()) return false;
        return true;
    }

    void printIntersection() {
        cout << "Intersection " << ID << "\n";
        for (int i = 0; i < 4; i++) {
            cout << "Lane " << i << ": ";
            lanes[i]->printLane();
            cout << "\n";
        }
    }
};
#endif
#pragma once
