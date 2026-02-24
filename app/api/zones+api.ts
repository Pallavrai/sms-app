const zones = [
  { id: "zone-a", name: "Zone A", description: "Main entrance & living area" },
  { id: "zone-b", name: "Zone B", description: "Bedroom & hallway" },
  { id: "zone-c", name: "Zone C", description: "Kitchen & dining" },
  { id: "zone-d", name: "Zone D", description: "Garden & perimeter" },
  { id: "zone-e", name: "Zone E", description: "Garage & driveway" },
];

export function GET(_request: Request): Response {
  return Response.json({ zones });
}
