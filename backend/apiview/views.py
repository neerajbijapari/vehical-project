from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Vehicle
from .serializers import VehicleSerializer

@api_view(['GET'])
def getdata(request):
    vehicles = Vehicle.objects.all()
    serializer = VehicleSerializer(vehicles, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def create_vehicle(request):
    serializer = VehicleSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Vehicle created successfully!"})
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def delete_vehicle(request, id):
    try:
        vehicle = Vehicle.objects.get(id=id)
        vehicle.delete()
        return Response({"message": "Vehicle deleted successfully!"})
    except Vehicle.DoesNotExist:
        return Response({"error": "Vehicle not found"}, status=404)

@api_view(['PUT'])
def update_vehicle(request, id):
    try:
        vehicle = Vehicle.objects.get(id=id)
    except Vehicle.DoesNotExist:
        return Response({"error": "Vehicle not found"}, status=404)

    serializer = VehicleSerializer(vehicle, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)
