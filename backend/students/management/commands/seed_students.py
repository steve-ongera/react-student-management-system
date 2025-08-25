from django.core.management.base import BaseCommand
from students.models import Student
from datetime import date
import random


class Command(BaseCommand):
    help = "Seed the database with 11 Kenyan students"

    def handle(self, *args, **kwargs):
        first_names = [
            "Brian", "Mercy", "Peter", "Faith", "David",
            "Rose", "Samuel", "Mary", "John", "Alice", "Kevin"
        ]
        last_names = [
            "Ochieng", "Wanjiru", "Otieno", "Njeri", "Mwangi",
            "Achieng", "Kamau", "Mutiso", "Omondi", "Chebet", "Kiptoo"
        ]
        departments = [
            "Computer Science",
            "Information Technology",
            "Business Administration",
            "Mechanical Engineering",
            "Electrical Engineering",
            "Nursing",
            "Education",
        ]

        for i in range(1, 12):  # create 11 students
            first_name = first_names[i-1]
            last_name = last_names[i-1]
            reg_no = f"MUT/2025/00{i:02d}"
            email = f"{first_name.lower()}.{last_name.lower()}@mut.ac.ke"
            dob = date(2000 + (i % 5), random.randint(1, 12), random.randint(1, 28))
            department = random.choice(departments)

            student, created = Student.objects.get_or_create(
                reg_no=reg_no,
                defaults={
                    "first_name": first_name,
                    "last_name": last_name,
                    "email": email,
                    "date_of_birth": dob,
                    "department": department,
                }
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f"✅ Created: {student}"))
            else:
                self.stdout.write(self.style.WARNING(f"⚠️ Already exists: {student}"))

        self.stdout.write(self.style.SUCCESS("🎉 Finished seeding 11 Kenyan students!"))
