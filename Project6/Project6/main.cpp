#include <iostream>
#include <fstream>
#include "TCC.h"
#include "EventManager.h"
#include "Vehicle.h"
#include "Node.h"

using namespace std;

// Safe findVehicle
Vehicle* findVehicle(int vid, TrafficControlCenter& tcc) {
    for (int i = 0; i < 2; i++) {
        if (!tcc.intersections[i]) continue;
        for (int l = 0; l < 4; l++) {
            Lane* lane = tcc.intersections[i]->lanes[l];
            if (!lane) continue;

            Node<Vehicle*>* cur = lane->pt.getFrontNode();
            while (cur) { if (cur->data && cur->data->ID == vid) return cur->data; cur = cur->next; }

            cur = lane->nc.getFrontNode();
            while (cur) { if (cur->data && cur->data->ID == vid) return cur->data; cur = cur->next; }

            cur = lane->fv.getFrontNode();
            while (cur) { if (cur->data && cur->data->ID == vid) return cur->data; cur = cur->next; }

            auto evCur = lane->ev.frontNode();
            while (evCur) { if (evCur->data && evCur->data->ID == vid) return evCur->data; evCur = evCur->next; }
        }
    }
    return nullptr;
}

int main() {
    TrafficControlCenter tcc;
    EventManager em;

    ifstream fin("input.txt");
    if (!fin.is_open()) {
        cout << "Error: input.txt not found!" << endl;
        return 1;
    }

    int n;
    fin >> n;
    for (int i = 0; i < n; i++) {
        char type;
        int time, vid, inter, lane, cross;
        fin >> type >> time >> vid >> inter >> lane >> cross;


        if (lane > 3) lane = 3;

        // Validate intersection
        if (inter < 0 || inter >= 2) {
            cout << "Error: Invalid intersection for Vehicle " << vid << endl;
            continue;
        }

        Vehicle* v = new Vehicle(vid, time, inter, lane, cross, type);
        Event* e = new Event(time, 'A', vid);
        em.addEvent(e);

        Lane* targetLane = tcc.intersections[inter]->lanes[lane];
        if (type == 'P') targetLane->pt.enqueue(v);
        else if (type == 'N') targetLane->nc.enqueue(v);
        else if (type == 'F') targetLane->fv.enqueue(v);
        else if (type == 'E') targetLane->ev.insert(v);
    }

    int currentTime = 0;
    const int maxTime = 1000; // Safety limit

    while ((!em.isEmpty() || !tcc.allEmpty()) && currentTime <= maxTime) {
        cout << "\n=== Time: " << currentTime << " ===\n";

        // Process events at this time
        Event* e = em.peek();
        while (e && e->time == currentTime) {
            e = em.popEvent();
            if (e) {
                cout << "Event: " << e->type << " Vehicle " << e->vehicleID << "\n";
                delete e;
            }
            e = em.peek();
        }

        // Print intersections and lanes
        for (int i = 0; i < 2; i++) {
            if (tcc.intersections[i]) {
                cout << "Intersection " << i << "\n";
                for (int l = 0; l < 4; l++) {
                    Lane* lane = tcc.intersections[i]->lanes[l];
                    if (!lane) continue;
                    cout << "  Lane " << lane->laneID << ": EV: "; lane->ev.printQueue();
                    cout << " | PT: "; lane->pt.printQueue();
                    cout << " | NC: "; lane->nc.printQueue();
                    cout << " | FV: "; lane->fv.printQueue();
                    cout << "\n";
                }
            }
        }


        for (int i = 0; i < 2; i++) {
            if (!tcc.intersections[i]) continue;
            for (int l = 0; l < 4; l++) {
                Lane* lane = tcc.intersections[i]->lanes[l];
                if (!lane) continue;

                if (!lane->pt.isEmpty()) lane->pt.dequeue();
                else if (!lane->nc.isEmpty()) lane->nc.dequeue();
                else if (!lane->fv.isEmpty()) lane->fv.dequeue();
                else if (!lane->ev.isEmpty()) lane->ev.dequeue();
            }
        }

        currentTime++;
    }

    cout << "\nSimulation Finished\n";
    return 0;
}
