from django.db import models

# Create your models here.
class Employee(models.Model):
    Name=models.CharField(max_length=250)
    Position=models.CharField(max_length=100)
    City=models.CharField(max_length=100)
    Salary=models.IntegerField()
    Mob=models.CharField(max_length=10,unique=True)
    Email=models.EmailField(max_length=100,unique=True)
    Join_Date=models.DateTimeField(auto_now_add=True)
    Update_Date=models.DateTimeField(auto_now=True)
    def __str__(self):
        return self.Name
    